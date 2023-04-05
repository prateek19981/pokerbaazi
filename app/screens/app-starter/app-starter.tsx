import React, { forwardRef, FunctionComponent, memo, Ref, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Animated, StatusBar, View } from 'react-native'

import RNBootSplash from 'react-native-bootsplash'
import isFunction from 'lodash/isFunction'

import { CustomImage, CustomTouchableOpacity, CustomLottieView, SwipeModal, AppUpdater, CustomText, CustomTextInput } from '@components'
import { checkAppMaintenance, Sentry } from '@services'
import { Device, images } from '@utils'
import { useStores } from '@models'

import LottieMaintenance from './assets/lottie-maintenance.json'

import IntroScreenProps, { IntroScreenRef } from './app-starter.props'
import { STARTER_COLOR, styles } from './app-starter.styles'

const ANIMATION_TIMING = 150

export const STEPS = {
  STATUS_START: 0,
  STATUS_VISIBLE: 1,
  STATUS_END: 2,

  FAILED_START: 2,
  FAILED_VISIBLE: 3,
  FAILED_END: 4,
}

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's used.

export const AppStarter: FunctionComponent<IntroScreenProps> = memo(forwardRef((props: IntroScreenProps, ref: Ref<IntroScreenRef>) => {
  const store = useStores()

  const [loaded, setLoaded] = useState(false)
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(true)
  const [remove, setRemove] = useState(false)
  const [maintenanceData, setMaintenanceData] = useState<any>(null)
  const [enabled, setEnabled] = useState(true)

  const hasMaintenance = !!maintenanceData
  const visible = useRef(new Animated.Value(1)).current
  const timeline = useRef(new Animated.Value(0)).current
  const initStatusLabel = useRef(null)
  const statusShown = useRef(false)
  const appUpdaterRef = useRef(null)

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
    }
  }, [])

  const fadeInStatus = useCallback(() => {
    if (!statusShown.current) {
      statusShown.current = true
      Animated.timing(timeline, {
        toValue: STEPS.STATUS_VISIBLE,
        duration: ANIMATION_TIMING,
        useNativeDriver: true,
      }).start()
    }
  }, [timeline])

  const hide = useRef(async () => {
    timeline.setValue(STEPS.STATUS_END)
    Animated.timing(visible, {
      toValue: 0,
      duration: ANIMATION_TIMING,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
      store.AppStateStore.setSplashVisible(false)
      RNBootSplash.hide({ fade: true })
      setRemove(true)
    })
  }).current

  const disconnect = useCallback(async () => {
    Animated.timing(timeline, {
      toValue: STEPS.FAILED_VISIBLE,
      duration: ANIMATION_TIMING,
      useNativeDriver: true,
    }).start()
  }, [timeline])

  const checkForUpdate = useRef(async () => {
    return await appUpdaterRef?.current?.checkForUpdate()
  }).current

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
      timeline.setValue(STEPS.STATUS_VISIBLE)
      setShowMaintenanceModal(true)
      setMaintenanceData(appMaintenance)
    }

    return appMaintenance

  }, [loaded])

  const updateInitStatus = useCallback((statusLabel: string) => {
    if (initStatusLabel.current) {
      initStatusLabel.current.setNativeProps({ text: statusLabel })
      initStatusLabel.current.setNativeProps({ display: statusLabel ? 'flex' : 'none' })
      fadeInStatus()
    }
  }, [])

  const onRetryPress = () => {
    timeline.setValue(STEPS.STATUS_START)
    props.onRetryPress && props.onRetryPress()
  }

  const onLaterPress = useRef(() => {
    setEnabled(false)
    props?.onUpdateLaterPress?.()
  }).current

  const onShowLogsPress = useRef(() => {
    store.DebuggeStore.setShowNetworkLogs(true)
  }).current

  useEffect(() => {
    if (loaded) {
      RNBootSplash.hide({ fade: true })
      isFunction(props.onRendered) && props.onRendered()
    }
  }, [loaded])

  useImperativeHandle(ref, () => ({ updateInitStatus, disconnect, checkForUpdate, checkForMaintenance, hide }))

  const headers = useMemo(() => {
    return (<>
      <StatusBar hidden />
      <Animated.View style={[styles.SplashContainer, animation.Splash]}>
        <CustomImage style={styles.SplashImage as unknown} source={images['image_splash']} resizeMode={'contain'} onLoad={() => setLoaded(true)}/>
      </Animated.View>
      <Animated.View style={[styles.StatusContainer, animation.Status]}>
        <View style={styles.StatusContainerView}>
          <ActivityIndicator style={styles.StatusIndicator} size="small" color={STARTER_COLOR} />
          <CustomTextInput style={styles.StatusLabel} ref={initStatusLabel} value={''} editable={false} />
        </View>
      </Animated.View>
      <Animated.View style={[styles.FailedDialogContainer, animation.Failed]}>
        {
          !Device.isRelease ? (
            <CustomTouchableOpacity onPress={onShowLogsPress} style={styles.ErrorLogsButton}>
              <CustomText style={styles.FailedDialogButtonText}>Show Network Logs</CustomText>
            </CustomTouchableOpacity>
          ) : null
        }
        <CustomTouchableOpacity onPress={onRetryPress}>
          <CustomText style={styles.FailedDialogButtonText}>Retry</CustomText>
        </CustomTouchableOpacity>
        <CustomText style={styles.FailedTitle}>Your Internet is disconnected.</CustomText>
      </Animated.View>
    </>)
  }, [])

  const maintenanceModal = useMemo(() => {
    return (
      <SwipeModal
        tag={'MaintenanceModal'}
        isVisible={hasMaintenance && showMaintenanceModal}
        enableSwipe={false}
        showHeader={false}
        containerStyle={styles.SwipeContentStyle}
        animatedContainerStyle={styles.AnimatedContainerStyle}
      >
        <View style={styles.MaintenanceDialogContainer}>
          {hasMaintenance && maintenanceData && (
            <View>
              <CustomText style={styles.MaintenanceDialogTitle}>{maintenanceData.messageTitle}</CustomText>
              <View style={styles.MaintenanceImageContainer}>
                <CustomLottieView style={styles.MaintenanceImage} source={LottieMaintenance} autoPlay loop />
              </View>
              <CustomText style={styles.MaintenanceDialogDescription}>{maintenanceData.messageDescription}</CustomText>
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
      <AppUpdater type={'modal'} onUpdateLaterPress={onLaterPress} ref={appUpdaterRef} enabled={enabled}/>
    </>
  )
}))
