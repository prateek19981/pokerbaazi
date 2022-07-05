import React, {
  forwardRef,
  FunctionComponent,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Animated, Text, View } from 'react-native'
import { makeStyles } from './app-updater.style'
import { useTheme } from '@theme'
import { Device, FlatList } from '@utils'
import { LottieView } from '../lottie-view'
import LottieUpdate from './assets/lottie-update.json'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import RNBootSplash from 'react-native-bootsplash'
import { Sentry, Updater } from '@services'
import { config } from '@config'
import { ProgressBar } from '../progress-bar'
import { SwipeModal } from '../swipe-modal'
import { LoadProgress } from '../load-progress'

interface UpdateChangeLogProps {
  type: 'modal' | 'screen'
  onUpdateLaterPress?: any
  ref: any
}

const update = new Updater({
  version: config.VERSION_ROW,
  url: Device.isRelease ? config.UPDATE_VERSION_URL_RELEASE
    : (Device.isProd ? config.UPDATE_VERSION_URL_STAGING_PROD : config.UPDATE_VERSION_URL_STAGING_TEST),
  storeUrl: (Device.isRelease && Device.isIOS) ? config.UPDATE_VERSION_URL_STORE_IOS : '',
  history: Device.isRelease ? config.UPDATE_HISTORY_URL_RELEASE : (Device.isProd ? config.UPDATE_HISTORY_URL_STAGING_PROD : config.UPDATE_HISTORY_URL_STAGING_TEST),
  provider: Device.isRelease ? config.UPDATE_APK_PROVIDER_RELEASE : (Device.isProd ? config.UPDATE_APK_PROVIDER_STAGING_PROD : config.UPDATE_APK_PROVIDER_STAGING_TEST),
  enabled: {
    apk: !Device.isDebug && Device.isAndroid,
    ipa: !Device.isDebug && Device.isIOS,
    app: !Device.isDebug,
  }
})

export const AppUpdater: FunctionComponent<UpdateChangeLogProps> = forwardRef((props, ref) => {

  const { type } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [showDebugVersion, setShowDebugVersion] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [fetchingUpdates, setFetchingUpdates] = useState(true)
  const [updateInfo, setUpdateInfo] = useState<any>(null)
  const [progress, setProgress] = useState<{ progress: number, receivedBytes: number, totalBytes: number }>({
    progress: 0,
    receivedBytes: 0,
    totalBytes: 0
  })

  const checkForUpdate = useRef(async () => {
    console.log('component checkForUpdate')
    setFetchingUpdates(true)
    let updateInfoResponse = null

    if (!Device.isDebug) {
      try {
        updateInfoResponse = await update.checkForUpdate(type === 'screen')
      } catch (err) {
        Sentry.log(`Error updating the app: ${err}`)
      }
    }
    console.log(' component checkForUpdate updateInfoResponse', updateInfoResponse)
    if (updateInfoResponse?.silentUpdate && type === 'modal') {
      update.downloadAndInstallSilently(info => {}).then(() => {})
    } else if (updateInfoResponse && !updateInfoResponse.networkError) {
      setUpdateInfo(updateInfoResponse)
    }
    console.log(' component end checkForUpdate')
    setFetchingUpdates(false)
    return updateInfoResponse
  }).current

  useImperativeHandle(ref, () => ({ checkForUpdate }))

  const UpdateDownloader = () => {
    return (
      <Animated.View style={styles.ProgressBarContainer}>
        <View style={styles.DownloadProgressContainer}>
          <Text style={styles.UpdateStatus}>Downloading</Text>
          <Text style={styles.UpdateStatusProgress}> ({progress.progress}%)</Text>
        </View>
        <ProgressBar
          progress={progress.progress}
          width={Device.screenWidth * 0.6}
          style={styles.ContainerProgress}
          progressStyle={styles.Progress}
        />
      </Animated.View>
    )
  }

  const onVersionPress = () => {
    setShowDebugVersion(!showDebugVersion)
  }

  const onLaterPress = useCallback(async () => {
    setUpdateInfo(null)
    props.onUpdateLaterPress && props.onUpdateLaterPress()
  }, [])

  const onUpdatePress = async (type) => {
    console.log('onUpdatePress')
    setIsDownloading(true)
    try {
      await update.download(info => setProgress({
        receivedBytes: info.receivedBytes,
        totalBytes: info.totalBytes,
        progress: Math.round(info.progress * 100)
      }))
      if (type === 'code-push') {
        RNBootSplash.show().then(() => {})
      }
      await update.install()
    } catch (error) {
      Sentry.log(`On Update game button press: ${error}`)
    }
    setIsDownloading(false)
  }

  const renderListHeaderComponent = useCallback(() => (
    <>
      <CustomTouchableOpacity style={styles.Center} onPress={onVersionPress}>
        <LottieView style={styles.ImageAvailable} source={LottieUpdate} autoPlay loop />
      </CustomTouchableOpacity>
      <Text style={styles.VersionChangelogTitle}>Version Changelog</Text>
    </>
  ), [isDark])

  const renderChangeLogItem = useCallback(({ item, index = 0 }) => {
    const version = item.version?.split('+')[0] || '9.9.9'
    const isHard = (item.version?.split('+')[1] || '')?.split('.')[1] === 'hard'
    const isForce = (item.version?.split('+')[1] || '')?.split('.')[2] === 'force'
    const versionText = `${version}`
    const versionTextDebug = `${version} - (${isHard ? 'Hard' : 'Soft'}, ${isForce ? 'Forced' : 'Non-Forced'})`
    return (
      <>
        <Text style={styles.TextVersion}>{showDebugVersion ? versionTextDebug : versionText}</Text>
        {
          item?.changes?.map((change, i) => (
            <View key={`change-${index}-${i}`} style={styles.ChangeLogItem}>
              {change?.trim() ? <Text style={styles.Bullet}>♦️</Text> : null}
              <Text style={styles.TextChange}>{change}</Text>
            </View>
          ))
        }
      </>)
  }, [updateInfo?.promo, showDebugVersion, isDark])

  const renderEmptyChangeLogItem = useMemo(() => {
    const versionData = {
      version: '2.0',
      changes: ['Bug fixes and improvements']
    }
    return renderChangeLogItem({ item: versionData })
  }, [])

  const keyExtractor = useRef((_, i) => `changelog-${i}`).current

  const AppUpdaterButtons = () => {
    if (type === 'modal') {
      return (
        <View style={styles.UpdateDialogButtonContainer}>
          {
            !updateInfo?.force
              ? <CustomTouchableOpacity style={styles.UpdateDialogButton} onPress={onLaterPress}>
                <View style={styles.UpdateDialogButtonNewLater}>
                  <Text style={styles.TextLater}>Later</Text>
                </View>
                </CustomTouchableOpacity>
              : null
          }
          <CustomTouchableOpacity style={styles.UpdateDialogButton} onPress={onUpdatePress}>
            <View style={styles.UpdateDialogButtonNew}>
              <Text style={styles.TextUpdate}>Update</Text>
            </View>
          </CustomTouchableOpacity>
        </View>
      )
    } else {
      return (
        <View style={styles.UpdateDialogButtonContainer}>
          {
            updateInfo?.enabled
              ? <CustomTouchableOpacity style={styles.UpdateDialogButton} onPress={onUpdatePress}>
                  <View style={styles.UpdateDialogButtonNew2}>
                    <Text style={styles.TextUpdate}>{'Update'}</Text>
                  </View>
                </CustomTouchableOpacity>
              : <View style={styles.UpdateDialogButton}>
                  <Text style={styles.TextNoUpdate}>{'Hooray! You are on our latest cutting edge version'}</Text>
                </View>
          }
        </View>
      )
    }
  }

  const AppUpdater = () => {
    return (
      <View style={styles.UpdateDialogContainer}>
        {type === 'modal' && <Text style={styles.UpdateDialogTitle}>Upgrading you to an all-new poker experience...</Text>}
        <View style={styles.ChangelogContainer}>
          <FlatList
            keyExtractor={keyExtractor}
            data={updateInfo?.promo || []}
            renderItem={renderChangeLogItem}
            ListEmptyComponent={renderEmptyChangeLogItem}
            ListHeaderComponent={renderListHeaderComponent}
            showsVerticalScrollIndicator={false}
          />
        </View>
        {
          isDownloading
            ? <UpdateDownloader />
            : <AppUpdaterButtons />
        }
      </View>
    )
  }

  if (type === 'modal') {
    return (
      <SwipeModal
        isVisible={!!updateInfo}
        inOutAnimation={'slide'}
        enableSwipe={false}
        showHeader={false}
        containerStyle={styles.SwipeContentStyle}
        animatedContainerStyle={styles.AnimatedContainerStyle}
      >
        <AppUpdater />
      </SwipeModal>
    )
  } else {
    return (
      fetchingUpdates
        ? <LoadProgress />
        : <AppUpdater />
    )
  }
})
