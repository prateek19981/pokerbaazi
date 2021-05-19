import React, { FunctionComponent, useEffect, useMemo, useRef, useCallback } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { Device, images, Storage } from '@utils'
import { observer } from 'mobx-react-lite'
import { Animated, Easing, Text, TouchableOpacity, View, InteractionManager } from 'react-native'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { CustomImage } from '../custom-image/custom-image'
import { styles, SPECIAL_SERIES_TABBAR_HEIGHT } from './nps-music.style'
import { BlurView } from "expo-blur"
import { isBoolean } from 'validate.js'
import { config } from '@config'
import RnSound from 'react-native-sound'
import resolveAssetSource from 'react-native/Libraries/Image/resolveAssetSource'

interface ActiveTableBadgeProps {}

const npsMusicSource = require('./nps.mp3')

const BottomTabScreens = [
  'Home', // Lobby Screens
]

const NormalScreens = [
  'SpecialSeriesInfo', 'SpecialSeriesSchedule', 'SpecialSeriesOffers', 'SpecialSeriesLeaderboard', // Special Series Screens
]

export const NpsMusicElement: FunctionComponent<ActiveTableBadgeProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()
  const animatedCircularRef = useRef(null)
  const npsMusicElementRef = useRef(null)
  const npsButtonRef = useRef(null)
  const controlsButtonRef = useRef(null)
  const npsMusicAdapter = useRef<RnSound>()
  const playerDetails = useRef({ currentTime: 0, playableDuration: 0 })
  const smallControlImage = useRef(null)
  const biggerControlImageRef = useRef(null)
  const isPlaying = useRef(true)
  const progressActiveTimer = useRef(null)
  const progressTimer = useRef(0)
  const playerPreviousState = useRef(false)
  const specialSeriesMusicElementRef = useRef(null)
  const translateY = useRef(new Animated.Value(Device.insetTop + 10)).current
  const currentRouteName = store.NavigationState.currentRouteName
  const isBottomTab = BottomTabScreens.includes(currentRouteName)
  const isNormalScreen = NormalScreens.includes(currentRouteName)
  const isAllowedScreen = isBottomTab || isNormalScreen
  const isVisible = isAllowedScreen

  const handleNavigateToNps = useCallback(() => {
    InteractionManager.runAfterInteractions(() => {
      navigation.navigate('SpecialSeries')
    })
  }, [])

  const loadNpsMusicFile = () => {
    const asset = resolveAssetSource(npsMusicSource)
    const filepath = asset ? asset.uri.replace('file://', '') : npsMusicSource
    return new Promise((resolve, reject) => {
      npsMusicAdapter.current = new RnSound(filepath, null, (error) => {
        if (error) {
          reject(error)
          console.log('failed to load the Nps Music', error)
        }
        resolve(npsMusicAdapter.current)
        console.log('Nps Music is successfully loaded & ready to play')
      })
    })
  }

  const handleProgressCircle = useRef((currentTime, totalPlayerDuration) => {
    animatedCircularRef.current.animate((currentTime / totalPlayerDuration) * 100, 1, Easing.quad)
  }).current

  // saving the state of music in AsyncStorage so that can be set the state of music at the app lauch.
  const savePlayerState = async(playerState) => {
    await Storage.saveString(config.NPS_MUSIC_STATE.musicState, playerState.toString(), Device.isRelease)
  }

  const reset = useRef(() => {
    npsMusicAdapter.current.stop(() => {
      // Note: If you want to play a sound after stopping and rewinding it,
      // it is important to call play() in a callback.
      // eslint-disable-next-line @typescript-eslint/no-use-before-define
      handleControlMusic(true)
    })
  }).current

  const onProgress = useRef((playerState) => {
    clearInterval(progressActiveTimer.current)
    if (!playerState) {
      return
    }
    // get the current time of the player when it was stopped and resume the music from the current time.
    npsMusicAdapter.current.getCurrentTime(currentTime => { progressTimer.current = currentTime })
    progressActiveTimer.current = setInterval(() => {
      progressTimer.current = progressTimer.current + 1

      // reset once current loop is completed.
      if (progressTimer.current > playerDetails.current.playableDuration) {
        progressTimer.current = 0
        handleProgressCircle(0, playerDetails.current.playableDuration)
        clearInterval(progressActiveTimer.current)
        reset()
      } else {
        handleProgressCircle(progressTimer.current, playerDetails.current.playableDuration)
      }
    }, 1000)
  }).current

  const pause = useRef(() => {
    npsMusicAdapter.current.pause()
  }).current

  const play = useRef(() => {
    npsMusicAdapter.current.play()
  }).current

  const handleControlMusic = useRef(async(playerState, saveState = false) => {
    playerPreviousState.current = isPlaying.current
    isPlaying.current = isBoolean(playerState) ? playerState : !isPlaying.current

    if (saveState || !isBoolean(playerState)) {
      savePlayerState(isPlaying.current)
    }

    if (isPlaying.current) {
      smallControlImage.current.setNativeProps({ source: images['image_pause_icon'] })
      biggerControlImageRef.current.setNativeProps({ source: images['image_pause_icon'] })
      play()
      onProgress(isPlaying.current)
    } else {
      smallControlImage.current.setNativeProps({ source: images['image_play_icon'] })
      biggerControlImageRef.current.setNativeProps({ source: images['image_play_icon'] })
      pause()
      onProgress(isPlaying.current)
    }
  }).current

  const getAnimatedValue = () => {
    if (isBottomTab) return Device.insetTop + 10
    else if (isNormalScreen) return Device.screenHeight - (SPECIAL_SERIES_TABBAR_HEIGHT * 2 + Device.insetBottom + 15)
    else return -(Device.insetTop + 10)
  }

  useEffect(() => {
    let isMusicReady
    (async() => {
      try {
        await loadNpsMusicFile()
        isMusicReady = true
        playerDetails.current.playableDuration = npsMusicAdapter.current.getDuration()
      } catch (e) {
      }
      // getting the state of music when app was closed.
      const wasPlaying = await Storage.loadString(config.NPS_MUSIC_STATE.musicState, Device.isRelease)

      const autoPlay = wasPlaying === 'true' || wasPlaying === null
      if (isMusicReady) {
        handleControlMusic(autoPlay)
      }

    })()
  }, [])

  useEffect(() => {
    if (isBottomTab) {
      npsMusicElementRef.current && npsMusicElementRef.current.setNativeProps({ style: styles.HomeNpsMusic })
      npsButtonRef.current && npsButtonRef.current.setNativeProps({ display: 'flex' })
      controlsButtonRef.current && controlsButtonRef.current.setNativeProps({ display: 'flex' })
      specialSeriesMusicElementRef.current && specialSeriesMusicElementRef.current.setNativeProps({ display: 'none' })
    } else {
      npsMusicElementRef.current && npsMusicElementRef.current.setNativeProps({ style: styles.SpecialSeriesNpsMusic })
      npsButtonRef.current && npsButtonRef.current.setNativeProps({ display: 'none' })
      controlsButtonRef.current && controlsButtonRef.current.setNativeProps({ display: 'none' })
      specialSeriesMusicElementRef.current && specialSeriesMusicElementRef.current.setNativeProps({ display: 'flex' })
    }

    Animated.timing(translateY, {
      toValue: getAnimatedValue(),
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: true
    }).start()

  }, [isBottomTab])

  // pause and play the music on appState change.
  useEffect(() => {
    if (store.isAppMinimized) {
      handleControlMusic(false)
    } else {
      handleControlMusic(playerPreviousState.current)
    }
  }, [store.isAppMinimized])

  useEffect(() => {
    if (isVisible) {
      npsMusicElementRef.current && npsMusicElementRef.current.setNativeProps({ opacity: 1 })
      handleControlMusic(playerPreviousState.current)

    } else {
      npsMusicElementRef.current && npsMusicElementRef.current.setNativeProps({ opacity: 0 })
      handleControlMusic(false)
    }
  }, [isVisible])

  return useMemo(() => {
    return (
      <Animated.View ref={npsMusicElementRef} style={[styles.NpsMusic, { transform: [{ translateY }] }]}>
        <TouchableOpacity ref={controlsButtonRef} activeOpacity={0.6} onPress={handleControlMusic} style={styles.CircularWrapper}>
          <View style={styles.MusicControlButton}>
            <CustomImage ref={smallControlImage} style={styles.MusicControlIcon} />
          </View>
          <AnimatedCircularProgress
            size={20}
            width={2}
            fill={0}
            ref={(ref) => { animatedCircularRef.current = ref }}
            style={styles.AnimatedProgress}
            tintColor={colors.palette.blueD4}
            backgroundColor={colors.palette.blue67}
          />
        </TouchableOpacity>
        <TouchableOpacity ref={npsButtonRef} activeOpacity={0.6} onPress={handleNavigateToNps} >
          <Text style={styles.NpsAnthemText}>NPS Anthem</Text>
        </TouchableOpacity>

        <View ref={specialSeriesMusicElementRef} style={styles.SpecialSeriesMusicElement}>
          <BlurView style={styles.BlurView} tint={'dark'} intensity={90}>
            <View style={styles.NpsIconWrapper} >
              <View style={styles.NpsIconView}>
                <CustomImage source={images['image_nps_music_icon']} style={styles.NpsIcon} />
              </View>
              <Text style={styles.NpsAnthemBiggerText}>NPS Anthem</Text>
            </View>
            <TouchableOpacity activeOpacity={0.6} onPress={handleControlMusic}>
              <CustomImage ref={biggerControlImageRef} style={styles.MusicBiggerControlIcon} />
            </TouchableOpacity>
          </BlurView>
        </View>
      </Animated.View>
    )
  }, [])
})
