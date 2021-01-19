import React, { FunctionComponent, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Animated, Image, Text, TouchableOpacity, View } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { colors, timing } from '@theme'
import isFunction from 'lodash/isFunction'
import { LOGO_TRANSLATE_Y, styles } from './app-update.styles'
import IntroScreenProps from './app-update.props'
import { ProgressBar, SwipeModal, Video } from '../../components'
import { Device } from '@utils'
import { Updater } from '@services'
import { Button, Card } from 'react-native-elements'
import { config } from '@config'
import { FlatList } from 'react-native-gesture-handler'
import { convertFileSize } from '../../services/updater/utils'

const splash = require('./../../../assets/splash.png')
const tourneyDetails = require('./assets/tourney-details.png')

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's used.

export const update = new Updater({
  apk: {
    enabled: false && !(config.MODE === 'testing' || config.MODE === 'dev'),
    url: `${config.UPDATE_APK_URL}`,
  },
  ipa: {
    enabled: false && !(config.MODE === 'testing' || config.MODE === 'dev'),
    url: `${config.UPDATE_IPA_URL}`,
  },
  app: {
    enabled: false && !(config.MODE === 'testing' || config.MODE === 'dev'),
  },
})

export const AppUpdate: FunctionComponent<IntroScreenProps> = memo(props => {
  const player = useRef(null)

  // FIXME: Only use ONE animated variable to control all animations:
  //  - Intro video play and fade out
  //  - Splash screen logo fade out
  //  - App update animation

  // App update animation.
  // const appUpdateMovieValue = useRef(new Animated.Value(0)).current

  const [loaded, setLoaded] = useState(false)
  const [checkingUpdates, setCheckingUpdates] = useState(false)
  const [installingUpdate, setInstalllingUpdates] = useState(false)
  const [showUpdateModal, setShowUpdateModal] = useState(true)
  const [remove, setRemove] = useState(false)
  const [info, setUpdateInfo] = useState<any>(null)

  const [progress, setProgress] = useState<number>(0)
  const [downloadSize, setDownloadSize] = useState<number>(0)

  const isUpdates = !!info
  const isDownload = isUpdates && (progress <= 1 && info.type !== 'app-store')
  const isForce = isUpdates && update.force

  const timeline = useRef(new Animated.Value(1)).current

  const animation = useMemo(() => {

    const isUpdateMovie = timeline.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })

    return {
      Container: {
        opacity: isUpdateMovie,
      },

      FooterImage: {
        opacity: isUpdateMovie,
      },

      Video: {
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

  const hideVideo = () => {
    Animated.timing(timeline, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
      setRemove(true)
    })
  }

  const playVideo = useCallback(async () => {
    timeline.setValue(1)
    if (player.current) {
      Device.isExpo
        ? player.current.playAsync()
        : player.current.setNativeProps({ paused: false })
    }
  }, [props])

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

      await update.download(progress => setProgress(Math.round(progress * 100)))

      setInstalllingUpdates(true)
      await update.install()
      setInstalllingUpdates(false)

      Animated.timing(timeline, {
        toValue: 5,
        duration: timing.quick,
        useNativeDriver: true,
      }).start()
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

  useEffect(() => {

    (async () => {

      if (loaded) {

        let updateInfo = null

        if (!Device.isExpo) {
          try {
            setCheckingUpdates(true)
            updateInfo = await update.checkForUpdate()
          } catch (err) {
            console.error('Error updating the app:', err)
          }
          setCheckingUpdates(false)
        }

        try { await SplashScreen.hideAsync() } catch (e) {}

        isFunction(props.onSplashed) && props.onSplashed()

        if (updateInfo) {
          setUpdateInfo(updateInfo)
          startUpdateMovie()
        } else {
          if (props.shouldPlayIntroVideo) {
            playVideo()
          } else {
            fadeLogo()
          }
        }

      }
    })()
  }, [startUpdateMovie, playVideo, loaded])

  const componentVideo = useMemo(() => props.shouldPlayIntroVideo && !isUpdates && (
    <Animated.View style={[styles.Container, animation.Video]}>
      <Video
        onPlaybackStatusUpdate={status => status.didJustFinish && hideVideo()}
        onEnd={() => hideVideo()}
        playerRef={player}
        resizeMode="cover"
        shouldPlay={false}
        paused={true}
        isMuted={false}
        style={styles.Video}
        source={require('./assets/splash.mp4')}
        onLoad={() => setLoaded(true)}
      />
    </Animated.View>
  ), [props.shouldPlayIntroVideo, isUpdates])

  const componentContainer = useMemo(() => {
    return (!props.shouldPlayIntroVideo || isUpdates) && (
      <>
        <Animated.View style={[styles.Container, animation.Container]} />
        <Animated.Image
          style={[styles.Logo, animation.LogoImage]}
          source={splash}
          onLoad={() => setLoaded(true)}
        />
      </>
    )
  }, [props.shouldPlayIntroVideo, isUpdates])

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

  const updateModal = useMemo(() =>
    <SwipeModal
      isVisible={isUpdates && showUpdateModal}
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
    </SwipeModal>, [isUpdates, isForce, showUpdateModal])

  return remove ? null : (
    <>
      <Animated.View style={[styles.LogoTextContainer, animation.LogoText]}>
        <Text style={styles.LogoText}>PokerBaazi.com</Text>
        <Text style={styles.LogoTextSuper}>TM</Text>
      </Animated.View>
      {componentContainer}
      {updateModal}
      {
        (checkingUpdates || installingUpdate) ? (
          <View style={styles.UpdateStatusContainer}>
            <Text style={styles.UpdateStatus}>{checkingUpdates ? 'Checking for updates' : 'Applying update'}</Text>
            <ActivityIndicator animating={true} size={'large'} color={'grey'}/>
          </View>
        )
          : isUpdates ? (
            <Animated.View style={[styles.ProgressBarContainer, animation.Progress]}>
              <Text style={styles.UpdateStatus}>Downloading new update</Text>
              <ProgressBar progress={progress} width={Device.windowWidth * 0.6}/>
              <Text style={styles.DownloadProgress}>{convertFileSize(info.size * progress * 0.01)} / {convertFileSize(info.size)} ({progress}%)</Text>
            </Animated.View>
          ) : null}
      {componentVideo}
    </>
  )
})
