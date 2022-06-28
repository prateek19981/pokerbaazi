import React, { FunctionComponent, memo, forwardRef, useImperativeHandle, useCallback, useEffect, useMemo, useRef, useState, Ref } from 'react'
import { ActivityIndicator, Animated, Text, View, StatusBar, TextInput } from 'react-native'

import RNBootSplash from 'react-native-bootsplash'
import isFunction from 'lodash/isFunction'

import { Updater, checkAppMaintenance, Sentry } from '@services'
import { AppKeepAwake, Device, FlatList, images } from '@utils'
import { config } from '@config'
import { CustomImage, CustomTouchableOpacity, LottieView, ProgressBar, SwipeModal } from '@components'

import IntroScreenProps, { IntroScreenRef } from './app-starter.props'
import { styles, STARTER_COLOR } from './app-starter.styles'

import LottieMaintenance from './assets/lottie-maintenance.json'
import LottieUpdate from './assets/lottie-update.json'
import { useStores } from '@models'

/**
 * The duration (ms) for quick animations.
 */
export const timing = {
  quick: 150,
  double: 300
}

const STEPS = {
  START: 0,

  STATUS_START: 0,
  STATUS_VISIBLE: 1,
  STATUS_END: 2,

  FAILED_START: 2,
  FAILED_VISIBLE: 3,
  FAILED_END: 4,

  PROGRESS_START: 4,
  PROGRESS_VISIBLE: 5,
  PROGRESS_END: 6,

  END: 6
}

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's used.

export const AppStarter: FunctionComponent<IntroScreenProps> = memo(forwardRef((props: IntroScreenProps, ref: Ref<IntroScreenRef>) => {
  const store = useStores()

  const update = useMemo(() => new Updater({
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
  }), [config])

  const [loaded, setLoaded] = useState(false)
  const [showUpdateModal, setShowUpdateModal] = useState(true)
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(true)
  const [remove, setRemove] = useState(false)
  const [info, setUpdateInfo] = useState<any>(null)
  const [maintenanceData, setMaintenanceData] = useState<any>(null)
  const [progress, setProgress] = useState<{progress: number, receivedBytes: number, totalBytes: number}>({ progress: 0, receivedBytes: 0, totalBytes: 0 })
  const hasUpdates = !!info
  const hasMaintenance = !!maintenanceData
  const isForce = hasUpdates && update.force
  const visible = useRef(new Animated.Value(1)).current
  const timeline = useRef(new Animated.Value(0)).current
  const initStatusLabel = useRef(null)
  const statusShown = useRef(false)

  const animation = useMemo(() => {
    return {
      Splash: {
        opacity: visible.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        }),
      },

      Status: {
        opacity: timeline.interpolate({
          inputRange: [STEPS.STATUS_START, STEPS.STATUS_VISIBLE, STEPS.STATUS_END],
          outputRange: [0, 1, 0],
          extrapolate: 'clamp',
        })
      },

      Failed: {
        opacity: timeline.interpolate({
          inputRange: [STEPS.FAILED_START, STEPS.FAILED_VISIBLE, STEPS.FAILED_END],
          outputRange: [0, 1, 0],
          extrapolate: 'clamp',
        })
      },

      Progress: {
        opacity: timeline.interpolate({
          inputRange: [STEPS.PROGRESS_START, STEPS.PROGRESS_VISIBLE, STEPS.PROGRESS_END],
          outputRange: [0, 1, 0],
          extrapolate: 'clamp',
        })
      },
    }
  }, [])

  const fadeInStatus = useCallback(() => {
    if (!statusShown.current) {
      statusShown.current = true
      Animated.timing(timeline, {
        toValue: STEPS.STATUS_VISIBLE,
        duration: timing.quick,
        useNativeDriver: true,
      }).start()
    }
  }, [timeline])

  const hide = useCallback(async () => {
    timeline.setValue(STEPS.STATUS_END)
    Animated.timing(visible, {
      toValue: 0,
      duration: timing.quick,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
      store.AppStateStore.setSplashVisible(false)
      setRemove(true)
    })
  }, [visible])

  const disconnect = useCallback(async () => {
    Animated.timing(timeline, {
      toValue: STEPS.FAILED_VISIBLE,
      duration: timing.quick,
      useNativeDriver: true,
    }).start()
  }, [timeline])

  const onUpdatePress = useCallback(async () => {
    setShowUpdateModal(false)
    Animated.timing(timeline, {
      toValue: STEPS.PROGRESS_VISIBLE,
      duration: timing.double,
      useNativeDriver: true,
    }).start(async () => {
      try {
        await update.download(info => setProgress({
          receivedBytes: info.receivedBytes,
          totalBytes: info.totalBytes,
          progress: Math.round(info.progress * 100)
        }))
        RNBootSplash.show().then(() => {})
        await update.install()
        Animated.timing(timeline, {
          toValue: STEPS.PROGRESS_END,
          duration: timing.double,
          useNativeDriver: true,
        }).start(() => {
          setProgress({ progress: 0, receivedBytes: 0, totalBytes: 0 })
          setShowUpdateModal(true)
        })
      } catch (error) {
        Sentry.log(`On Update game button press: ${error}`)
        disconnect()
      }
    })
  }, [timeline])

  const onLaterPress = useCallback(async () => {
    setShowUpdateModal(false)
    props.onUpdateLaterPress && props.onUpdateLaterPress()
  }, [])

  const checkForUpdate = useCallback(async () => {
    let updateInfo = null

    if (!Device.isDebug) {
      try {
        updateInfo = await update.checkForUpdate()
      } catch (err) {
        Sentry.log(`Error updating the app: ${err}`)
      }
    }

    if (updateInfo && !updateInfo.networkError) {
      timeline.setValue(1)
      setShowUpdateModal(true)
      setUpdateInfo(updateInfo)
    }
    return updateInfo
  }, [loaded])

  const checkForMaintenance = useCallback(async () => {
    let appMaintenance = null

    if (!Device.isDebug) {
      try {
        appMaintenance = await checkAppMaintenance()
      } catch (err) {
        Sentry.log(`Error in fetching maintenance: ${err}`)
      }
    }

    if (appMaintenance?.enabled) {
      timeline.setValue(1)
      setShowMaintenanceModal(true)
      setMaintenanceData(appMaintenance)
    }

    return appMaintenance

  }, [loaded])

  const keyExtractor = useRef((_, i) => `changelog-${i}`).current

  const updateInitStatus = useCallback((statusLabel: string) => {
    if (initStatusLabel.current) {
      initStatusLabel.current.setNativeProps({ text: statusLabel })
      initStatusLabel.current.setNativeProps({ display: statusLabel ? 'flex' : 'none' })
      fadeInStatus()
    }
  }, [])

  const onRetryPress = () => {
    timeline.setValue(0)
    props.onRetryPress && props.onRetryPress()
  }

  const onShowLogsPress = useRef(() => {
    store.DebuggeStore.setShowNetworkLogs(true)
  }).current

  useEffect(() => {
    if (loaded) {
      RNBootSplash.hide({ fade: true }).then(() => {})
      isFunction(props.onRendered) && props.onRendered()
    }
  }, [loaded])

  useEffect(
    useCallback(() => {
      AppKeepAwake.activateKeepAwake()

      return () => {
        AppKeepAwake.deactivateKeepAwake()
      }

    }, [])
  )

  useImperativeHandle(ref, () => ({ updateInitStatus, disconnect, checkForUpdate, checkForMaintenance, hide }))

  const renderChangeLogItem = useCallback(({ item, index = 0 }) => {
    return (
      <>
        <Text style={styles.TextVersion}>Version {item.version?.split('+')[0] || ''}</Text>
        {
          item?.changes?.map((change, i) => (
            <View key={`change-${index}-${i}`} style={styles.ChangeLogItem}>
              {change?.trim() ? <View style={styles.Bullet} /> : null}
              <Text style={styles.TextChange}>{change}</Text>
            </View>
          ))
        }
      </>)
  }, [])

  const renderEmptyChangeLogItem = useMemo(() => {
    if (info) {
      const versionData = {
        version: info.version,
        changes: ['Bug fixes and improvements']
      }
      return renderChangeLogItem({ item: versionData })
    }
    return null
  }, [info])

  const renderListHeaderComponent = useCallback(() => (
    <View style={styles.Center}>
      <LottieView style={styles.ImageAvailable} source={LottieUpdate} autoPlay loop />
    </View>
  ), [])

  const headers = useMemo(() => {
    return (<>
      <StatusBar hidden />
      <Animated.View style={[styles.SplashContainer, animation.Splash]}>
        <CustomImage style={styles.SplashImage as unknown} source={images['image_splash']} resizeMode={'contain'} onLoad={() => setLoaded(true)}/>
      </Animated.View>
      <Animated.View style={[styles.StatusContainer, animation.Status]}>
        <View style={styles.StatusContainerView}>
          <ActivityIndicator
            style={styles.StatusIndicator}
            size="small"
            color={STARTER_COLOR}
          />
          <TextInput
            style={styles.StatusLabel}
            ref={initStatusLabel}
            value={''}
            editable={false}
          />
        </View>
      </Animated.View>
      <Animated.View style={[styles.FailedDialogContainer, animation.Failed]}>
        {
          !Device.isRelease ? (
            <CustomTouchableOpacity onPress={onShowLogsPress} style={styles.ErrorLogsButton}>
              <Text style={styles.FailedDialogButtonText}>Show Network Logs</Text>
            </CustomTouchableOpacity>
          ) : null
        }
        <CustomTouchableOpacity onPress={onRetryPress}>
          <Text style={styles.FailedDialogButtonText}>Retry</Text>
        </CustomTouchableOpacity>
        <Text style={styles.FailedTitle}>Your Internet is disconnected.</Text>
      </Animated.View>
    </>)
  }, [])

  const updateModal = useMemo(() => {
    return (
      <SwipeModal
        isVisible={hasUpdates && showUpdateModal}
        inOutAnimation={'slide'}
        enableSwipe={false}
        showHeader={false}
        containerStyle={styles.SwipeContentStyle}
        animatedContainerStyle={styles.AnimatedContainerStyle}
      >
        <View style={styles.UpdateDialogContainer}>
          <Text style={styles.UpdateDialogTitle}>Upgrading you to an all-new poker experience...</Text>
          <View style={styles.ChangelogContainer}>
            <FlatList
              keyExtractor={keyExtractor}
              data={ info?.promo || []}
              renderItem={renderChangeLogItem}
              ListEmptyComponent={renderEmptyChangeLogItem}
              ListHeaderComponent={renderListHeaderComponent}
              showsVerticalScrollIndicator={false}
            />
          </View>
          <View style={styles.UpdateDialogButtonContainer}>
            {
              !isForce
                ? <CustomTouchableOpacity style={styles.UpdateDialogButton} onPress={onLaterPress}>
                  <Text style={styles.TextLater}>Later</Text>
                </CustomTouchableOpacity> : null
            }
            <CustomTouchableOpacity style={styles.UpdateDialogButton} onPress={onUpdatePress}>
              <Text style={styles.TextUpdate}>Update</Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </SwipeModal>
    )
  }, [hasUpdates, isForce, showUpdateModal])

  const maintenanceModal = useMemo(() => {
    return (
      <SwipeModal
        isVisible={hasMaintenance && showMaintenanceModal}
        inOutAnimation={'slide'}
        enableSwipe={false}
        showHeader={false}
        containerStyle={styles.SwipeContentStyle}
        animatedContainerStyle={styles.AnimatedContainerStyle}
      >
        <View style={styles.MaintenanceDialogContainer}>
          {hasMaintenance && maintenanceData && (
            <View>
              <Text style={styles.MaintenanceDialogTitle}>{maintenanceData.messageTitle}</Text>
              <View style={styles.MaintenanceImageContainer}>
                <LottieView style={styles.MaintenanceImage} source={LottieMaintenance} autoPlay loop />
              </View>
              <Text style={styles.MaintenanceDialogDescription}>{maintenanceData.messageDescription}</Text>
            </View>
          )}
        </View>
      </SwipeModal>
    )
  }, [hasMaintenance, showMaintenanceModal])

  return remove ? null : (
    <>
      {headers}
      {maintenanceModal}
      {updateModal}
      <Animated.View style={[styles.ProgressBarContainer, animation.Progress]}>
        <View style={styles.DownloadProgressContainer}>
          <Text style={styles.UpdateStatus}>Downloading</Text>
          <Text style={styles.UpdateStatusProgress}> ({progress.progress}%)</Text>
        </View>
        <ProgressBar progress={progress.progress} width={Device.windowWidth * 0.6} style={styles.ContainerProgress} progressStyle={styles.Progress}/>
        {/* <Text style={styles.DownloadProgress}> {convertFileSize(progress.totalBytes)}</Text> */}
      </Animated.View>
    </>
  )
}))
