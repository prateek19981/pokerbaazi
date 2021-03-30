import React, {
  FunctionComponent,
  memo,
  forwardRef,
  useImperativeHandle,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  Ref,
} from 'react'
import { ActivityIndicator, Animated, Text, TouchableOpacity, View, StatusBar, TextInput } from 'react-native'
import { colors, timing } from '@theme'
import isFunction from 'lodash/isFunction'
import { LOGO_TRANSLATE_Y, styles } from './app-starter.styles'
import IntroScreenProps, { IntroScreenRef } from './app-starter.props'
import { ProgressBar, SwipeModal } from '../../components'
import { Device, images } from '@utils'
import { Updater } from '@services'
import { config } from '@config'
import { FlatList } from 'react-native-gesture-handler'
import { convertFileSize } from '../../services/updater/utils'
import FastImage from 'react-native-fast-image'
import { BlockTimingProps, BlockTimingRef } from '../poker-table-view/blocks/block-timing/block-timing.props'
import RNBootSplash from 'react-native-bootsplash'
import CodePush from 'react-native-code-push'

const splash = images['image_splash']
// const tourneyDetails = images['image_tourney_details']

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's used.

const AnimatedCustomImage = Animated.createAnimatedComponent(FastImage)

export const AppStarter: FunctionComponent<IntroScreenProps> = memo(forwardRef((props: IntroScreenProps, ref: Ref<IntroScreenRef>) => {

  const update = useMemo(() => new Updater({
    version: config.VERSION_ROW,
    url: Device.isRelease ? config.UPDATE_VERSION_URL_RELEASE : (Device.isProd ? config.UPDATE_VERSION_URL_STAGING_PROD : config.UPDATE_VERSION_URL_STAGING_TEST),
    history: Device.isRelease ? config.UPDATE_HISTORY_URL_RELEASE : (Device.isProd ? config.UPDATE_HISTORY_URL_STAGING_PROD : config.UPDATE_HISTORY_URL_STAGING_TEST),
    provider: Device.isRelease ? config.UPDATE_APK_PROVIDER_RELEASE : (Device.isProd ? config.UPDATE_APK_PROVIDER_STAGING_PROD : config.UPDATE_APK_PROVIDER_STAGING_TEST),
    enabled: {
      apk: Device.isAndroid && !Device.isDebug,
      ipa: Device.isIOS && !Device.isDebug,
      app: !Device.isDebug && !Device.isRelease,
    }
  }), [config])

  const player = useRef(null)

  // FIXME: Only use ONE animated variable to control all animations:
  //  - Splash screen logo fade out
  //  - App update animation

  // App update animation.
  // const appUpdateMovieValue = useRef(new Animated.Value(0)).current

  const [loaded, setLoaded] = useState(false)
  const [checkingUpdates, setCheckingUpdates] = useState(false)
  const [installinUpdate, setInstallinUpdates] = useState(false)
  const [showUpdateModal, setShowUpdateModal] = useState(true)
  const [remove, setRemove] = useState(false)
  const [info, setUpdateInfo] = useState<any>(null)
  const [hasDisconnected, setDisconnected] = useState(false)

  const [failedUpdates, setFailedUpdates] = useState<boolean>(false)

  const [progress, setProgress] = useState<{progress: number, receivedBytes: number, totalBytes: number}>({ progress: 0, receivedBytes: 0, totalBytes: 0 })
  const [downloadSize, setDownloadSize] = useState<number>(0)

  const hasUpdates = !!info
  const isDownload = hasUpdates && (progress.progress <= 1 && info.type !== 'app-store')
  const isForce = hasUpdates && update.force

  const initStatusLabel = useRef()

  const timeline = useRef(new Animated.Value(1)).current
  const statusValue = useRef(new Animated.Value(0)).current
  const statusShown = useRef(false)

  const animation = useMemo(() => {

    const isUpdateMovie = timeline.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })

    return {
      Status: {
        opacity: statusValue,
      },
      Container: {
        opacity: isUpdateMovie,
      },

      FooterImage: {
        opacity: isUpdateMovie,
      },

      Progress: {
        opacity: Animated.multiply(
          isUpdateMovie,
          timeline.interpolate({
            inputRange: [3, 4, 5],
            outputRange: [0, 1, 0],
            extrapolate: 'clamp',
          })
        ),
      },

      LogoText: {
        opacity: Animated.multiply(
          isUpdateMovie,
          timeline.interpolate({
            inputRange: [2, 2.5],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          }),
        )
      },

      LogoImage: {
        opacity: isUpdateMovie,
        transform: [{
          translateY: timeline.interpolate({
            inputRange: [1, 2],
            outputRange: [0, -LOGO_TRANSLATE_Y],
            extrapolate: 'clamp',
          })
        }]
      }
    }
  }, [])

  const fadeInStatus = useCallback(async () => {
    if (!statusShown.current) {
      statusShown.current = true
      Animated.timing(statusValue, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start()
    }
  }, [statusValue])

  const fadeLogo = useCallback(async () => {
    Animated.timing(timeline, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
      setRemove(true)
    })
  }, [timeline])

  const onUpdatePress = useCallback(async () => {
    setShowUpdateModal(false)
    Animated.timing(timeline, {
      toValue: 4,
      duration: timing.quick,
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
          toValue: 5,
          duration: timing.quick,
          useNativeDriver: true,
        }).start(() => {
          setProgress({ progress: 0, receivedBytes: 0, totalBytes: 0 })
          setShowUpdateModal(true)
        })
      } catch {
        setFailedUpdates(true)
      }
    })
  }, [timeline])

  const onLaterPress = useCallback(async () => {
    setShowUpdateModal(false)
    await update.skip()
    fadeLogo()
  }, [])

  const startUpdateMovie = useCallback(async () => {
    Animated.timing(timeline, {
      toValue: 3,
      duration: timing.quick,
      useNativeDriver: true,
    }).start()
  }, [timeline])

  const checkForUpdate = useCallback(async () => {
    setDisconnected(false)
    setFailedUpdates(false)

    let updateInfo = null

    if (!Device.isDebug) {
      try {
        setCheckingUpdates(true)
        updateInfo = await update.checkForUpdate()
      } catch (err) {
        console.error('Error updating the app:', err)
      }
      setCheckingUpdates(false)
    }

    if (updateInfo) {
      timeline.setValue(1)
      setShowUpdateModal(true)
      setInstallinUpdates(false)
      setUpdateInfo(updateInfo)
      startUpdateMovie()
      return true
    } else {
      // fadeLogo()
      return false
    }

  }, [startUpdateMovie, loaded])

  const disconnected = useCallback(async () => setDisconnected(true), [])

  const updateInitStatus = useCallback((statusLabel: string) => {

    // @ts-ignore
    initStatusLabel.current.setNativeProps({ text: statusLabel })

    fadeInStatus()

  }, [])

  const splashImage = useMemo(() => {
    return !hasUpdates && (
      <Animated.View style={[styles.SplashContainer, animation.LogoImage]}>
        <FastImage
          style={styles.SplashImage as unknown}
          source={splash}
          onLoad={() => setLoaded(true)}
          resizeMode={'contain'}
        />
        <Animated.View style={[styles.StatusContainer, animation.Status]}>
          <ActivityIndicator
            style={styles.StatusIndicator}
            size="small"
            color="#ffffff"
          />
          <TextInput
            style={styles.StatusLabel}
            ref={initStatusLabel}
            value={''}
            editable={false}
          />
        </Animated.View>

      </Animated.View>
    )
  }, [hasUpdates])

  const renderChangeLogItem = useRef(({ item, index = 0 }) => {
    return (
      <>
        <Text style={styles.TextVersion}>{item.version}</Text>
        {
          item?.changes?.map((change, i) => (
            <View key={`change-${index}-${i}`} style={styles.ChangeLogItem}>
              <View style={styles.Bullet}/>
              <Text style={styles.TextChange}>{change}</Text>
            </View>
          ))
        }
      </>)
  }).current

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

  const keyExtractor = useRef((_, i) => `changelog-${i}`).current

  const updateModal = useMemo(() => {
    return (
      <SwipeModal
        isVisible={hasUpdates && showUpdateModal}
        inOutAnimation={'fade'}
        enableSwipe={false}
        showHeader={false}
        contentContainerStyle={{ flex: 1 }}
        animatedContainerStyle={{ flex: 0.5 }}>
        <View style={styles.UpdateDialogContainer}>
          <Text style={styles.UpdateDialogTitle}>New Update</Text>
          <View style={styles.ChangelogContainer}>
            <Text style={styles.ChangelogTitle}>Changelog</Text>
            <FlatList
              keyExtractor={keyExtractor}
              data={info?.promo || []}
              renderItem={renderChangeLogItem}
              ListEmptyComponent={renderEmptyChangeLogItem} />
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

  const failedModal = useMemo(() => {
    return (
      <SwipeModal
        isVisible={failedUpdates}
        inOutAnimation={'fade'}
        enableSwipe={false}
        showHeader={false}
        contentContainerStyle={{ flex: 1 }}
        animatedContainerStyle={{ flex: 0.5 }}>
        <View style={[styles.UpdateDialogContainer, styles.UpdateDialogWarningContainer]}>
          <Text style={[styles.UpdateDialogTitle, styles.UpdateDialogWarningTitle]}>Error</Text>
          <View style={styles.ChangelogContainer}>
            <Text style={styles.ChangelogTitle}>Unknown error. Please check your connection.</Text>
          </View>
          <View style={styles.UpdateDialogButtonContainer}>
            <TouchableOpacity style={styles.UpdateDialogButton} activeOpacity={0.5} onPress={checkForUpdate}>
              <Text style={styles.TextLater}>Retry</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SwipeModal>
    )
  }, [failedUpdates])

  const disconnectedModal = useMemo(() => {
    return (
      <SwipeModal
        isVisible={hasDisconnected}
        inOutAnimation={'fade'}
        enableSwipe={false}
        showHeader={false}
        contentContainerStyle={{ flex: 1 }}
        animatedContainerStyle={{ flex: 0.5 }}>
        <View style={[styles.UpdateDialogContainer, styles.UpdateDialogWarningContainer]}>
          <Text style={[styles.UpdateDialogTitle, styles.UpdateDialogWarningTitle]}>Error</Text>
          <View style={styles.ChangelogContainer}>
            <Text style={styles.ChangelogTitle}>Your Internet is disconnected.</Text>
          </View>
          <View style={styles.UpdateDialogButtonContainer}>
            <TouchableOpacity style={styles.UpdateDialogButton} activeOpacity={0.5} onPress={() => CodePush.restartApp()}>
              <Text style={styles.TextLater}>Retry</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SwipeModal>
    )
  }, [hasDisconnected])

  useEffect(() => {
    if (loaded) {
      RNBootSplash.hide().then(() => {})
      isFunction(props.onRendered) && props.onRendered()
      // checkForUpdate().then(() => {})
    }
  }, [startUpdateMovie, loaded])

  useImperativeHandle(ref, () => ({ updateInitStatus, disconnected, checkForUpdate, fadeLogo }))

  return remove ? null : (
    <>
      <StatusBar hidden />
      <Animated.View style={[styles.Container, animation.Container]} />
      <Animated.View style={[styles.LogoTextContainer, animation.LogoText]}>
        <Text style={styles.LogoText}>PokerBaazi.com</Text>
        <Text style={styles.LogoTextSuper}>TM</Text>
      </Animated.View>
      {splashImage}
      {failedModal}
      {disconnectedModal}
      {updateModal}
      {
        // installingUpdate ? (
        //   <View style={styles.UpdateStatusContainer}>
        //     <Text style={styles.UpdateStatus}>{'Applying update'}</Text>
        //     <ActivityIndicator animating={true} size={'large'} color={'grey'} />
        //   </View>
        // ) :
        hasUpdates ? (
          <Animated.View style={[styles.ProgressBarContainer, animation.Progress]}>
            <Text style={styles.UpdateStatus}>Downloading new update</Text>
            <ProgressBar progress={progress.progress} width={Device.windowWidth * 0.6} />
            <View style={styles.DownloadProgressContainer}>
              <Text style={[styles.DownloadProgress, styles.DownloadProgressReceived]}>{convertFileSize(progress.receivedBytes)}</Text>
              <Text style={styles.DownloadProgress}> / {convertFileSize(progress.totalBytes)} ({progress.progress}%)</Text>
            </View>
          </Animated.View>
        ) : null
      }
    </>
  )
}))
