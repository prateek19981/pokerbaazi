import React, { FunctionComponent, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Animated, Image, Text } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { timing } from '@theme'
import isFunction from 'lodash/isFunction'
import { LOGO_TRANSLATE_Y, styles } from './app-update.styles'
import IntroScreenProps from './app-update.props'
import { ProgressBar, Video } from '../../components'
import { Device } from '@utils'
import { Updater } from '@services'
import { Button } from 'react-native-elements'
import { config } from '@config'
import { Carousel } from './components/carousel/carousel'

const splash = require('./../../../assets/splash.png')
const tourneyDetails = require('./assets/tourney-details.png')

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's used.

export const update = new Updater({
  apk: {
    enabled: !(config.MODE === 'testing' || config.MODE === 'dev'),
    url: `${config.UPDATE_APK_URL}?time=${new Date().getTime()}`,
  },
  ipa: {
    enabled: !(config.MODE === 'testing' || config.MODE === 'dev'),
    url: `${config.UPDATE_IPA_URL}?time=${new Date().getTime()}`,
  },
  app: {
    enabled: !(config.MODE === 'testing' || config.MODE === 'dev'),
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
  const [remove, setRemove] = useState(false)
  const [info, setUpdateInfo] = useState<any>(null)
  const [progress, setProgress] = useState<number>(0)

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

      Confirm: {
        opacity: Animated.multiply(
          isUpdateMovie,
          timeline.interpolate({
            inputRange: [2, 3, 4, 5],
            outputRange: [0, 1, 0, 1],
            extrapolate: 'clamp',
          })
        )
      },

      Carousel: {
        opacity: Animated.multiply(
          isUpdateMovie,
          timeline.interpolate({
            inputRange: [2.5, 3],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          })
        )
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

  const onDownload = useCallback(async () => {
    Animated.timing(timeline, {
      toValue: 4,
      duration: timing.quick,
      useNativeDriver: true,
    }).start(async () => {
      await update.download((progress) => {
        setProgress(Math.round(progress * 100))
      })
      Animated.timing(timeline, {
        toValue: 5,
        duration: timing.quick,
        useNativeDriver: true,
      }).start()
    })
  }, [timeline])

  const onInstall = useCallback(async () => {
    await update.install()
  }, [])

  const onSkip = useCallback(async () => {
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
            updateInfo = await update.checkForUpdate()
          } catch (err) {
            console.error('Error updating the app:', err)
          }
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

  const componentUpdates = useMemo(() => isUpdates && (
    <>
      <Carousel style={animation.Carousel} data={info.promo}/>
      <Animated.View style={[styles.LogoTextContainer, animation.LogoText]}>
        <Text style={styles.LogoText}>PokerBaazi.com</Text>
        <Text style={styles.LogoTextSuper}>TM</Text>
      </Animated.View>
      <Animated.View style={[styles.Confirm, animation.Confirm]}>
        {
          !isForce && (<Button title={'Skip'} onPress={onSkip} buttonStyle={styles.Button} />)
        }
        {
          isDownload ? (
            <Button title={'Download'} onPress={onDownload} buttonStyle={styles.Button} />
          ) : (
            <Button title={'Install'} onPress={onInstall} buttonStyle={styles.Button} />
          )
        }
      </Animated.View>
      <Animated.Image style={[styles.FooterImage, animation.FooterImage]} source={tourneyDetails}/>
    </>
  ), [isUpdates, isDownload, isForce])

  return remove ? null : (
    <>
      {componentContainer}
      {componentUpdates}
      {isUpdates && (
        <Animated.View style={[styles.ProgressBarContainer, animation.Progress]}>
          <ProgressBar progress={progress} width={Device.windowWidth * 0.6}/>
        </Animated.View>
      )}
      {componentVideo}
    </>
  )
})
