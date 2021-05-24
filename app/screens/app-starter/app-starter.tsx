import React, { FunctionComponent, memo, forwardRef, useImperativeHandle, useCallback, useEffect, useMemo, useRef, useState, Ref } from 'react'
import { ActivityIndicator, Animated, Text, TouchableOpacity, View, StatusBar, TextInput, NativeModules } from 'react-native'

import CodePush from 'react-native-code-push'
import RNBootSplash from 'react-native-bootsplash'
import { FlatList } from 'react-native-gesture-handler'
import * as KeepAwake from 'expo-keep-awake'
import FastImage from 'react-native-fast-image'
import isFunction from 'lodash/isFunction'

import { Updater, checkAppMaintenance, Sentry } from '@services'
import { Device, images } from '@utils'
import { config } from '@config'
import { LottieView, ProgressBar, SwipeModal } from '@components'

import { convertFileSize } from '../../services/updater/utils'
import IntroScreenProps, { IntroScreenRef } from './app-starter.props'
import { LOGO_TRANSLATE_Y, styles, STARTER_COLOR } from './app-starter.styles'

import LottieMaintenance from './assets/lottie-maintenance.json'
import LottieUpdate from './assets/lottie-update.json'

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

  // FIXME: Only use ONE animated variable to control all animations:
  //  - Splash screen logo fade out
  //  - App update animation

  // App update animation.
  // const appUpdateMovieValue = useRef(new Animated.Value(0)).current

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
    Animated.timing(visible, {
      toValue: 0,
      duration: timing.quick,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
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
        console.error('Error updating the app:', err)
      }
    }

    if (updateInfo) {
      Device.isAndroid && NativeModules.AndroidUtils.clearAndroidCache()
      timeline.setValue(1)
      setShowUpdateModal(true)
      setUpdateInfo(updateInfo)
      return true
    } else {
      return false
    }

  }, [loaded])

  const checkForMaintenance = useCallback(async () => {
    let appMaintenance = null

    if (!Device.isDebug) {
      try {
        appMaintenance = await checkAppMaintenance()
      } catch (err) {
        Sentry.log(`Error in fetching maintenance: ${err}`)
        console.error('Error in fetching maintenance:', err)
      }
    }

    if (appMaintenance?.enabled) {
      timeline.setValue(1)
      setShowMaintenanceModal(true)
      setMaintenanceData(appMaintenance)
      return true
    } else {
      return false
    }

  }, [loaded])

  const keyExtractor = useRef((_, i) => `changelog-${i}`).current

  const updateInitStatus = useCallback((statusLabel: string) => {
    if (initStatusLabel.current) {
      initStatusLabel.current.setNativeProps({ text: statusLabel })
      fadeInStatus()
    }
  }, [])

  useEffect(() => {
    if (loaded) {
      RNBootSplash.hide().then(() => {})
      isFunction(props.onRendered) && props.onRendered()
    }
  }, [loaded])

  useEffect(
    useCallback(() => {
      KeepAwake.activateKeepAwake()

      return () => {
        KeepAwake.deactivateKeepAwake()
      }

    }, [])
  )

  useImperativeHandle(ref, () => ({ updateInitStatus, disconnect, checkForUpdate, checkForMaintenance, hide }))

  const renderChangeLogItem = useCallback(({ item, index = 0 }) => {
    return (
      <>
        <Text style={styles.TextVersion}>Version {item.version}</Text>
        {
          item?.changes?.map((change, i) => (
            <View key={`change-${index}-${i}`} style={styles.ChangeLogItem}>
              <View style={styles.Bullet}/>
              <Text style={styles.TextChange}>{change}</Text>
            </View>
          ))
        }
      </>)
  }, [])

  const renderEmptyChangeLogItem = useMemo(() => {
    if (info) {
      const vesionData = {
        version: info.version,
        changes: ['Bug fixes and improvements']
      }
      return renderChangeLogItem({ item: vesionData })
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
        <FastImage
          style={styles.SplashImage as unknown}
          source={images['image_splash']}
          onLoad={() => setLoaded(true)}
          resizeMode={'contain'}
        />
      </Animated.View>
      <Animated.View style={[styles.StatusContainer, animation.Status]}>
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
      </Animated.View>
      <Animated.View style={[styles.FailedDialogContainer, animation.Failed]}>
        <TouchableOpacity activeOpacity={0.5} onPress={() => CodePush.restartApp()}>
          <Text style={styles.FailedDialogButtonText}> Retry </Text>
        </TouchableOpacity>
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
                ? <TouchableOpacity style={styles.UpdateDialogButton} activeOpacity={0.5} onPress={onLaterPress}>
                  <Text style={styles.TextLater}>Later</Text>
                </TouchableOpacity> : null
            }
            <TouchableOpacity style={styles.UpdateDialogButton} activeOpacity={0.5} onPress={onUpdatePress}>
              <Text style={styles.TextUpdate}>Update</Text>
            </TouchableOpacity>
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
