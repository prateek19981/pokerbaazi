import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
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
import config from '@config'
import { Carousel } from './components/carousel/carousel'

const splash = require('./../../../assets/splash.png')
const tourneyDetails = require('./assets/tourney-details.png')

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's used.

export const update = new Updater({
  apk: {
    enabled: config.CHECK_UPDATES_APK,
    url: `${config.UPDATE_APK_URL}?time=${new Date().getTime()}`,
  },
  ipa: {
    enabled: config.CHECK_UPDATES_IPA,
    url: `${config.UPDATE_IPA_URL}?time=${new Date().getTime()}`,
  },
  app: {
    enabled: config.CHECK_UPDATES_APP,
  },
})

export const AppUpdate: FunctionComponent<IntroScreenProps> = props => {
  const player = useRef(null)

  // TODO: Only use ONE animated variable to control all animations:
  //  - Intro video play and fade out
  //  - Splash screen logo fade out
  //  - App update animation

  // Fade out video after playing.
  const introVideoFadeValue = useRef(new Animated.Value(1)).current

  // Fade out logo if there is no update.
  const introImageFadeValue = useRef(new Animated.Value(1)).current

  // App update animation.
  const appUpdateMovieValue = useRef(new Animated.Value(0)).current

  const [loaded, setLoaded] = useState(false)
  const [remove, setRemove] = useState(false)
  const [info, setUpdateInfo] = useState<any>(null)
  const [progress, setProgress] = useState<number>(0)

  const isUpdates = !!info
  const isDownload = isUpdates && (progress <= 1 && info.type !== 'app-store')
  const isForce = isUpdates && update.force

  const onDownload = useCallback(async () => {
    Animated.timing(appUpdateMovieValue, {
      toValue: 3,
      duration: timing.quick,
      useNativeDriver: true,
    }).start(async () => {
      await update.download((progress) => {
        setProgress(Math.round(progress * 100))
      })
      Animated.timing(appUpdateMovieValue, {
        toValue: 4,
        duration: timing.quick,
        useNativeDriver: true,
      }).start()
    })
  }, [appUpdateMovieValue])

  const onInstall = useCallback(async () => {
    await update.install()
  }, [])

  const onSkip = useCallback(async () => {
    await update.skip()
  }, [])

  const hideVideo = () => {
    Animated.timing(introVideoFadeValue, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
      setRemove(true)
    })
  }
  const playIntroVideo = useCallback(async () => {
    introImageFadeValue.setValue(0)
    if (player.current) {
      config.IS_DEV
        ? player.current.playAsync()
        : player.current.setNativeProps({ paused: false })
    }
  }, [props])

  const fadeSplashLogo = useCallback(async () => {
    Animated.timing(introImageFadeValue, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
      setRemove(true)
    })
  }, [introImageFadeValue, props])

  const startUpdateMovie = useCallback(async () => {
    introImageFadeValue.setValue(0)
    Animated.timing(appUpdateMovieValue, {
      toValue: 2,
      duration: timing.quick,
      useNativeDriver: true,
    }).start()
  }, [appUpdateMovieValue])

  const logoTranslateY = appUpdateMovieValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -LOGO_TRANSLATE_Y],
    extrapolate: 'clamp',
  })

  const logoTextOpacity = appUpdateMovieValue.interpolate({
    inputRange: [1, 1.5],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const textOpacity = appUpdateMovieValue.interpolate({
    inputRange: [1.5, 2],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const footerOpacity = appUpdateMovieValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const progressOpacity = appUpdateMovieValue.interpolate({
    inputRange: [2, 3, 4],
    outputRange: [0, 1, 0],
    extrapolate: 'clamp',
  })

  const confirmOpacity = appUpdateMovieValue.interpolate({
    inputRange: [1, 2, 3, 4],
    outputRange: [0, 1, 0, 1],
    extrapolate: 'clamp',
  })

  const mainContainerOpacity = Animated.add(
    introImageFadeValue,
    appUpdateMovieValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })
  )

  const checkForUpdate = useCallback(async () => {
    try {
      const updateInfo = !config.IS_DEV ? await update.checkForUpdate() : null
      try { await SplashScreen.hideAsync() } catch (e) {}
      if (updateInfo) {
        setUpdateInfo(updateInfo)
        startUpdateMovie()
      } else {
        if (props.shouldPlayIntroVideo) {
          playIntroVideo()
        } else {
          fadeSplashLogo()
        }
      }
    } catch (err) {
      // skip this screen if err ?
      console.error('err', err)
    }
  }, [startUpdateMovie, playIntroVideo])

  useEffect(() => {
    loaded && checkForUpdate()
  }, [checkForUpdate, loaded])

  return remove ? null : (
    <>
      {props.shouldPlayIntroVideo && (
        <Animated.View style={[styles.Container, { opacity: introVideoFadeValue }]}>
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
      )}
      <Animated.View style={[styles.Container, { opacity: mainContainerOpacity }]}>
        <Animated.Image
          style={[styles.Logo, { transform: [{ translateY: logoTranslateY }] }]}
          source={splash}
          onLoad={() => setLoaded(true)}
        />
        <Animated.View style={[styles.LogoTextContainer, { opacity: logoTextOpacity }]}>
          <Text style={styles.LogoText}>PokerBaazi.com</Text>
          <Text style={styles.LogoTextSuper}>TM</Text>
        </Animated.View>
        {isUpdates && (<Carousel style={{ opacity: textOpacity }} data={info.promo}/>)}
        <Animated.View style={[styles.FooterContainer, { opacity: footerOpacity }]}>
          <Animated.View style={[styles.Confirm, { opacity: confirmOpacity }]}>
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
          <Animated.View style={[styles.ProgressBarContainer, { opacity: progressOpacity }]}>
            <ProgressBar progress={progress} width={Device.windowWidth * 0.6}/>
          </Animated.View>
          <Image style={styles.FooterImage} source={tourneyDetails}/>
        </Animated.View>
      </Animated.View>
    </>
  )
}
