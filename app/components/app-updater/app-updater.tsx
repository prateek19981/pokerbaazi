import React, { forwardRef, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import RNBootSplash from 'react-native-bootsplash'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { DATE_FORMAT, Device, FlatList, formatDate, Logger, PACK_VERSION } from '@utils'
import { config } from '@config'
import {  ErrorHandler, Updater } from '@services'

import { useStores } from '@models'

import { CustomLottieView } from '../custom-lottie-view'
import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { ProgressBar } from '../progress-bar'
import { ModalAnimation, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { LoadProgress } from '../load-progress'

import { makeStyles } from './app-updater.style'
import { Lotties } from '@assets'

export interface IAppUpdaterRef {
  checkForUpdate: () => Promise<any>
}

interface IAppUpdaterProps {
  type: 'modal' | 'screen'
  enabled?: boolean
  onUpdateLaterPress?: any
  ref: IAppUpdaterRef
}

type UpdateInfoResponse = {
  silentUpdate: boolean
  networkError: Error
} | null

const enableUpdates =  !Device.isDebug

const onUpdaterError = (type?, description?, error?) => {
  Logger.error(`type - ${type} = description - ${description}`, error)
}

const update = new Updater({
  version: config.VERSION_ROW,
  url: Device.isIOS
    ? (
      Device.isRelease ? config.UPDATE_VERSION_URL_RELEASE_IOS : Device.isProd ? config.UPDATE_VERSION_URL_STAGING_PROD_IOS : config.UPDATE_VERSION_URL_STAGING_TEST_IOS
    )
    : (
      Device.isRelease ? config.UPDATE_VERSION_URL_RELEASE_ANDROID : Device.isProd ? config.UPDATE_VERSION_URL_STAGING_PROD_ANDROID : config.UPDATE_VERSION_URL_STAGING_TEST_ANDROID
    ),
  storeUrl: (Device.isRelease && Device.isIOS) ? config.UPDATE_VERSION_URL_STORE_IOS : '',
  provider: Device.isRelease ? config.UPDATE_APK_PROVIDER_RELEASE : (Device.isProd ? config.UPDATE_APK_PROVIDER_STAGING_PROD : config.UPDATE_APK_PROVIDER_STAGING_TEST),
  enabled: {
    apk: enableUpdates && Device.isAndroid,
    ipa: enableUpdates && Device.isIOS,
    app: enableUpdates
  },
  isIOS: Device.isIOS,
  isAndroid: Device.isAndroid,
  isPlayStore: Device.isFree && Device.isRelease,
  onUpdaterError
})

const UpdateDownloader = ({ styles, progress }) => (
  <Animated.View style={styles.ProgressBarContainer}>
    <View style={styles.DownloadProgressContainer}>
      <CustomText style={styles.UpdateStatus}>Downloading</CustomText>
      <CustomText style={styles.UpdateStatusProgress}> ({progress.progress}%)</CustomText>
    </View>
    <ProgressBar
      progress={progress.progress}
      width={Device.screenWidth * 0.6}
      style={styles.ContainerProgress}
      progressStyle={styles.Progress}
    />
  </Animated.View>
)

const AppUpdaterButtons = ({ styles, type, onLaterPress, onUpdatePress, onInstallUpdatePress, updateInfo, downloadProgress }) => {
  if (type === 'modal') {
    return (
      <View style={styles.UpdateDialogButtonContainer}>
        {
          !updateInfo?.force
            ? <CustomTouchableOpacity style={styles.UpdateDialogButton} onPress={onLaterPress}>
              <View style={styles.UpdateDialogButtonNewLater}>
                <CustomText style={styles.TextLater}>Later</CustomText>
              </View>
            </CustomTouchableOpacity>
            : null
        }
        <CustomTouchableOpacity style={styles.UpdateDialogButton} onPress={onUpdatePress}>
          <View style={styles.UpdateDialogButtonNew}>
            <CustomText style={styles.TextUpdate}>Update</CustomText>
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
              <CustomText style={styles.TextUpdate}>{'Install Update'}</CustomText>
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
                <CustomText style={styles.TextUpdate}>{'Update'}</CustomText>
              </View>
            </CustomTouchableOpacity>
            : <View style={styles.UpdateDialogButton}>
              <CustomText style={styles.TextNoUpdate}>{'Hooray! You are on our latest cutting edge version'}</CustomText>
            </View>
        }
      </View>
    )
  }
}

const ChangeLog = ({ styles, updateInfo, showDebugVersion, isDark, onVersionPress }) => {
  const keyExtractor = useRef((_, i) => `changelog-${i}`).current

  const renderChangeLogItem = useCallback(({ item, index = 0 }) => {

    let time = ''
    try {
      time = formatDate(item.time, DATE_FORMAT.DD_MMM_YYYY)
    } catch (e) {
      Logger.log(`'APP_UPDATE_PARSE_TIME_ERROR': ${e}`)
    }

    const version = item.version?.split('+')[0] || '9.9.9'
    const isHard = (item.version?.split('+')[1] || '')?.split('.')[1] === 'hard'
    const isForce = (item.version?.split('+')[1] || '')?.split('.')[2] === 'force'
    const versionText = `Version ${version}`
    const versionTextDebug = `Version ${version} - (${isHard ? 'Hard' : 'Soft'}, ${isForce ? 'Forced' : 'Non-Forced'})`
    return (
      <View style={styles.ChangeLogContainer}>
        <View style={styles.TextVersionContainer}>
          <CustomText style={styles.TextVersion}>{showDebugVersion ? versionTextDebug : versionText}</CustomText>
          <CustomText style={styles.TextVersionDate}>{time}</CustomText>
        </View>
        {
          item?.changes?.map((change, i) => (
            <View key={`change-${index}-${i}`} style={styles.ChangeLogItem}>
              {change?.trim() ? <CustomText style={styles.Bullet}>♦️</CustomText> : null}
              <CustomText style={styles.TextChange}>{change}</CustomText>
            </View>
          ))
        }
      </View>)
  }, [updateInfo?.promo, showDebugVersion, isDark])

  const EmptyChangeLogItem = useMemo(() => {
    const versionData = {
      version: PACK_VERSION,
      changes: ['Bug fixes and improvements']
    }
    return renderChangeLogItem({ item: versionData })
  }, [])

  const ListHeaderComponent = useMemo(() => (
    <>
      <CustomTouchableOpacity style={styles.Center} onPress={onVersionPress}>
        <CustomLottieView style={styles.ImageAvailable} source={Lotties.AppUpdates} autoPlay={true} loop={true} />
      </CustomTouchableOpacity>
      <CustomText style={styles.VersionChangelogTitle}>What's New</CustomText>
      <CustomText style={styles.VersionChangelogSubTitle}>(Current Version - {PACK_VERSION})</CustomText>
    </>
  ), [isDark])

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

const AppUpdaterView = observer(({ type, onLaterPress }: any) => {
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
        RNBootSplash.show()
      }
      await update.install()
    } catch (error) {
      Logger.error(`On Update game button press: ${error}`, error)
      ErrorHandler.error(error)
    }
    store.AppUpdateStore.setDownloading(false)
  }
  const onInstallUpdatePress = useRef(() => {
    update.install()
  }).current

  const onVersionPress = () => {
    setShowDebugVersion(!showDebugVersion)
  }

  return (
    <View style={[styles.UpdateDialogContainer, type === 'modal' && styles.UpdateDialogContainerModal]}>
      {type === 'modal' && (
        <CustomText style={styles.UpdateDialogTitle}>New Update Available</CustomText>
      )}
      <ChangeLog
        styles={styles}
        updateInfo={updateInfo}
        showDebugVersion={showDebugVersion}
        isDark={isDark}
        onVersionPress={onVersionPress}
      />
      {isDownloading
        ? (
          <UpdateDownloader styles={styles} progress={downloadProgress} />
        )
        : (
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

export const AppUpdater = observer(forwardRef((props: IAppUpdaterProps, ref: Ref<IAppUpdaterRef>) => {

  const { type, enabled = true } = props
  const store = useStores()
  const { updateInfo, isCheckingUpdates } = store.AppUpdateStore
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const checkForUpdate = useRef(async () => {
    store.AppUpdateStore.setCheckingUpdates(true)
    let updateInfoResponse: UpdateInfoResponse = null

    if (enableUpdates) {
      try {
        updateInfoResponse = await update.checkForUpdate(type === 'screen')
      } catch (err) {
        Logger.error(`Error in checkForUpdate: ${err}`, err)
      }
    }
    if (updateInfoResponse?.silentUpdate && type === 'modal') {
      update.downloadAndInstallSilently(store)
    }
    if (updateInfoResponse && !updateInfoResponse.networkError) {
      store.AppUpdateStore.setUpdateInfo(updateInfoResponse)
    }
    store.AppUpdateStore.setCheckingUpdates(false)
    return updateInfoResponse
  }).current

  useImperativeHandle(ref, () => ({ checkForUpdate }))

  if (type === 'modal') {
    return (
      <SwipeModal
        isVisible={updateInfo && !updateInfo.silentUpdate && enabled}
        inOutAnimation={ModalAnimation.SLIDE}
        enableSwipe={false}
        showHeader={false}
        containerStyle={styles.SwipeContentStyle}
        animatedContainerStyle={styles.AnimatedContainerStyle}
        tag={'AppUpdater'}
      >
        <AppUpdaterView type={type} onLaterPress={props.onUpdateLaterPress} />
      </SwipeModal>
    )
  } else {
    return (
      isCheckingUpdates
        ? <LoadProgress />
        : <AppUpdaterView type={type} onLaterPress={props.onUpdateLaterPress} />
    )
  }
}))
