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
  const timeline = useRef(new Animated.Value(0)).current
  // const fadeOutValue = useRef(new Animated.Value(1)).current
  const animatedValue = useRef(new Animated.Value(0)).current

  const [loaded, setLoaded] = useState(false)
  const [remove, setRemove] = useState(false)
  const [info, setInfo] = useState<any>(null)
  const [progress, setProgress] = useState<number>(0)

  const isUpdates = !!info
  const isDownload = isUpdates && (progress <= 1 && info.type !== 'app-store')
  const isForce = isUpdates && update.force

  const play = () => {
    if (player.current) {
      config.IS_DEV
        ? player.current.playAsync()
        : player.current.setNativeProps({ paused: false })
    }
  }

  const onDownload = useCallback(async () => {
    Animated.timing(animatedValue, {
      toValue: 3,
      duration: timing.quick,
      useNativeDriver: true,
    }).start(async () => {
      await update.download((progress) => {
        setProgress(Math.round(progress * 100))
      })
      Animated.timing(animatedValue, {
        toValue: 4,
        duration: timing.quick,
        useNativeDriver: true,
      }).start()
    })
  }, [animatedValue])

  const onInstall = useCallback(async () => {
    await update.install()
  }, [])

  const onSkip = useCallback(async () => {
    await update.skip()
  }, [])

  const startFadeOut = useCallback(async () => {
    play()
    Animated.timing(timeline, {
      toValue: 1,
      duration: 6000,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
      setRemove(true)
    })
  }, [timeline, props])

  const startFadeIn = useCallback(async () => {
    Animated.timing(animatedValue, {
      toValue: 2,
      duration: timing.quick,
      useNativeDriver: true,
    }).start()
  }, [animatedValue])

  const fadeOutValue = timeline.interpolate({
    inputRange: [0.99, 1],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  })

  const logoTranslateY = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -LOGO_TRANSLATE_Y],
    extrapolate: 'clamp',
  })

  const logoTextOpacity = animatedValue.interpolate({
    inputRange: [1, 1.5],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const textOpacity = animatedValue.interpolate({
    inputRange: [1.5, 2],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const footerOpacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const progressOpacity = animatedValue.interpolate({
    inputRange: [2, 3, 4],
    outputRange: [0, 1, 0],
    extrapolate: 'clamp',
  })

  const confirmOpacity = animatedValue.interpolate({
    inputRange: [1, 2, 3, 4],
    outputRange: [0, 1, 0, 1],
    extrapolate: 'clamp',
  })

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const checkForUpdate = useCallback(async () => {
    try {
      const info = await update.checkForUpdate()
      try {
        await SplashScreen.hideAsync()
      } catch (e) {
      }
      if (info) {
        setInfo(info)
        startFadeIn()
      } else {
        startFadeOut()
      }
    } catch (err) {
      // skip this screen if err ?
      console.error('err', err)
    }
  }, [startFadeIn, startFadeOut])

  useEffect(() => {
    loaded && checkForUpdate()
  }, [checkForUpdate, loaded])

  return remove ? null : (
    <>
      {props.shouldPlayIntroVideo && (
        <Animated.View style={[styles.Container, { opacity: fadeOutValue }]}>
          <Video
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
      <Animated.View style={[styles.Container, { opacity }]}>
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
              !isForce && (
                <Button
                  title={"Skip"}
                  onPress={onSkip}
                  buttonStyle={styles.Button}
                />
              )
            }
            {
              isDownload ? (
                <Button
                  title={"Download"}
                  onPress={onDownload}
                  buttonStyle={styles.Button}
                />
              ) : (
                <Button
                  title={"Install"}
                  onPress={onInstall}
                  buttonStyle={styles.Button}
                />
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
