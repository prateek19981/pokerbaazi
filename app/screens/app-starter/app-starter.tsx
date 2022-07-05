import React, {
  forwardRef,
  FunctionComponent,
  memo,
  Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { ActivityIndicator, Animated, StatusBar, Text, TextInput, View } from 'react-native'

import RNBootSplash from 'react-native-bootsplash'
import isFunction from 'lodash/isFunction'

import { checkAppMaintenance, Sentry } from '@services'
import { AppKeepAwake, Device, images } from '@utils'
import { CustomImage, CustomTouchableOpacity, LottieView, SwipeModal, AppUpdater } from '@components'

import IntroScreenProps, { IntroScreenRef } from './app-starter.props'
import { STARTER_COLOR, styles } from './app-starter.styles'

import LottieMaintenance from './assets/lottie-maintenance.json'
import { useStores } from '@models'

const ANIMATION_TIMING = 150

export const STEPS = {
  START: 0,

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

  const hide = useCallback(async () => {
    timeline.setValue(STEPS.STATUS_END)
    Animated.timing(visible, {
      toValue: 0,
      duration: ANIMATION_TIMING,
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
      duration: ANIMATION_TIMING,
      useNativeDriver: true,
    }).start()
  }, [timeline])

  const checkForUpdate = useRef(async () => {
    console.log(' starter checkForUpdate')

    const updateResponse = await appUpdaterRef.current.checkForUpdate()
    console.log('updateResponse', updateResponse)
    timeline.setValue(STEPS.STATUS_END)
    return updateResponse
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
      timeline.setValue(1)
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
      <AppUpdater type={'modal'} onUpdateLaterPress={props.onUpdateLaterPress} ref={appUpdaterRef}/>
    </>
  )
}))
