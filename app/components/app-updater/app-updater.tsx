import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Text, View } from 'react-native'
import { makeStyles } from './app-updater.style'
import { useTheme } from '@theme'
import { codePush, Device, FlatList, getPackVersion } from '@utils'
import { CustomLottieView } from '../custom-lottie-view'
import LottieUpdate from './assets/lottie-update.json'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import RNBootSplash from 'react-native-bootsplash'
import { Sentry, Updater } from '@services'
import { config } from '@config'
import { ProgressBar } from '../progress-bar'
import { SwipeModal } from '../swipe-modal'
import { LoadProgress } from '../load-progress'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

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

const UpdateDownloader = ({ styles, progress }) => {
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

const AppUpdaterButtons = ({ styles, type, onLaterPress, onUpdatePress, onInstallUpdatePress, updateInfo, downloadProgress, }) => {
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
  } else if (downloadProgress?.progress >= 100) {
    return (
      <View style={styles.UpdateDialogButtonContainer}>
        {
          <CustomTouchableOpacity style={styles.UpdateDialogButton} onPress={onInstallUpdatePress}>
            <View style={styles.UpdateDialogButtonNew2}>
              <Text style={styles.TextUpdate}>{'Install Update'}</Text>
            </View>
          </CustomTouchableOpacity>
        }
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

const ChangeLog = ({ styles, updateInfo, showDebugVersion, isDark, onVersionPress }) => {
  const keyExtractor = useRef((_, i) => `changelog-${i}`).current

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

  const EmptyChangeLogItem = useMemo(() => {
    const versionData = {
      version: getPackVersion(),
      changes: ['Bug fixes and improvements']
    }
    return renderChangeLogItem({ item: versionData })
  }, [])

  const ListHeaderComponent = useMemo(() => {
    return (
      <>
        <CustomTouchableOpacity style={styles.Center} onPress={onVersionPress}>
          <CustomLottieView style={styles.ImageAvailable} source={LottieUpdate} autoPlay loop />
        </CustomTouchableOpacity>
        <Text style={styles.VersionChangelogTitle}>Version Changelog (Current Version - {getPackVersion()})</Text>
      </>
    )
  }, [isDark])

  return (
    <View style={styles.ChangelogContainer}>
      <FlatList
        keyExtractor={keyExtractor}
        data={updateInfo?.promo || []}
        renderItem={renderChangeLogItem}
        ListEmptyComponent={EmptyChangeLogItem}
        ListHeaderComponent={ListHeaderComponent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

const AppUpdaterView = observer(({ type, onLaterPress } : any) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { isDownloading, downloadProgress, updateInfo } = store.AppUpdateStore
  const [showDebugVersion, setShowDebugVersion] = useState(false)

  const onUpdatePress = async () => {
    store.AppUpdateStore.setDownloading(true)
    try {
      await update.download(store)
      if (updateInfo?.type === 'code-push' && type === 'modal') {
        RNBootSplash.show().then(() => {})
      }
      await update.install()
    } catch (error) {
      Sentry.log(`On Update game button press: ${error}`)
    }
    store.AppUpdateStore.setDownloading(false)
  }
  const onInstallUpdatePress = useRef(() => {
    codePush.default.restartApp(false)
  }).current

  const onVersionPress = () => {
    setShowDebugVersion(!showDebugVersion)
  }

  return (
    <View style={styles.UpdateDialogContainer}>
      {type === 'modal' && (
        <Text style={styles.UpdateDialogTitle}>Upgrading you to an all-new poker experience...</Text>
      )}
      <ChangeLog
        styles={styles}
        updateInfo={updateInfo}
        showDebugVersion={showDebugVersion}
        isDark={isDark}
        onVersionPress={onVersionPress}
      />
      {isDownloading ? (
        <UpdateDownloader styles={styles} progress={downloadProgress} />
      ) : (
        <AppUpdaterButtons
          styles={styles}
          type={type}
          onLaterPress={onLaterPress}
          onUpdatePress={onUpdatePress}
          updateInfo={updateInfo}
          downloadProgress={downloadProgress}
          onInstallUpdatePress={onInstallUpdatePress}
        />
      )}
    </View>
  )
})

export const AppUpdater = observer(forwardRef((props:UpdateChangeLogProps, ref) => {

  const { type } = props
  const store = useStores()
  const { updateInfo, isCheckingUpdates } = store.AppUpdateStore

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const checkForUpdate = useRef(async () => {
    store.AppUpdateStore.setCheckingUpdates(true)
    let updateInfoResponse = null

    if (!Device.isDebug) {
      try {
        updateInfoResponse = await update.checkForUpdate(type === 'screen')
      } catch (err) {
        Sentry.log(`Error updating the app: ${err}`)
      }
    }
    if (updateInfoResponse?.silentUpdate && type === 'modal') {
      update.downloadAndInstallSilently(store)
    } else if (updateInfoResponse && !updateInfoResponse.networkError) {
      store.AppUpdateStore.setUpdateInfo(updateInfoResponse)
    }
    store.AppUpdateStore.setCheckingUpdates(false)
    return updateInfoResponse
  }).current

  const onLaterPress = useCallback(async () => {
    store.AppUpdateStore.setUpdateInfo(null)
    props.onUpdateLaterPress && props.onUpdateLaterPress()
  }, [])

  useImperativeHandle(ref, () => ({ checkForUpdate }))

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
        <AppUpdaterView type={type} onLaterPress={onLaterPress} />
      </SwipeModal>
    )
  } else {
    return (
      isCheckingUpdates
        ? <LoadProgress />
        : <AppUpdaterView type={type} onLaterPress={onLaterPress} />
    )
  }
}))
