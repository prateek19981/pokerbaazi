import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { Easing, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { Audio, InterruptionModeIOS } from 'expo-av'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { ExpoAudioPlayer, images } from '@utils'

import { CircularProgress } from '../circular-progress'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { makeStyles } from './audio-player-component.style'

interface MusicPlaceholderProps {
  audioUri: string,
  isLooping?: boolean
}

export const PlayerComponent = observer(forwardRef((props: MusicPlaceholderProps, ref) => {

  const store = useStores()

  const { audioUri, isLooping = false } = props

  const { shouldPlayAudio, playOnLaunch } = store.AudioPlayerStore

  const isLoaded = useRef(false)
  const isPlayingAudio = useRef(false)

  const playAudio = useRef(ExpoAudioPlayer.play).current

  const pauseAudio = useRef(ExpoAudioPlayer.pause).current

  const stopAudio = useRef(ExpoAudioPlayer.stop).current

  const loadAudio = async (audioUrl) => {
    const result = await ExpoAudioPlayer.load(audioUrl, isLooping)
    if (result.isLoaded && isPlayingAudio.current) {
      isLoaded.current = true
      store.AudioPlayerStore.setTotalDuration(result.durationMillis)
      playAudio()
    }
  }

  const setProgressListener = () => {
    ExpoAudioPlayer.setProgressListener((progress) => {
      if (progress.didJustFinish) {
        stopAudio()
        store.AudioPlayerStore.setCurrentTime(0)
        store.AudioPlayerStore.setPlaying(false)
      } else {
        store.AudioPlayerStore.setCurrentTime(progress.positionMillis)
      }
    })
  }

  const removeProgressListener = () => {
    ExpoAudioPlayer.removeProgressListener()
  }

  useEffect(() => {
    if (shouldPlayAudio && audioUri) {
      isPlayingAudio.current = true
      isLoaded.current ? playAudio() : loadAudio(audioUri)
      setProgressListener()
    } else {
      isPlayingAudio.current = false
      if (isLoaded.current) {
        pauseAudio()
        removeProgressListener()
      }
    }
  }, [shouldPlayAudio, audioUri])

  useEffect(() => {
    if (playOnLaunch) {
      store.AudioPlayerStore.setPlaying(true)
    }

    return () => {
      removeProgressListener()
      store.AudioPlayerStore.setPlaying(false)
      store.AudioPlayerStore.setCurrentTime(0)
      stopAudio()
    }
  }, [])

  useImperativeHandle(ref, () => ({ play: playAudio, pause: pauseAudio, stop: stopAudio }))

  return null

}))

interface ProgressComponentProps {
  title?: string
  imageUri?: string
  type?: 'mini' | 'large' | 'hidden'
  onPress?: () => void
}

export const ProgressComponent = observer((props: ProgressComponentProps) => {

  const store = useStores()

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { type = 'mini', title = 'POKER', imageUri, onPress } = props
  const { isPlaying, totalDuration, currentTime } = store.AudioPlayerStore

  const isMiniPlayer = type === 'mini'

  const animatedCircularRef = useRef(null)

  const togglePlayingStatus = () => {
    store.AudioPlayerStore.setPlaying(!isPlaying)
  }

  useEffect(() => {
    animatedCircularRef.current?.animate((currentTime / totalDuration) * 100, 1, Easing.quad)
  }, [currentTime, totalDuration])

  if (isMiniPlayer) {
    return (
      <View style={styles.ContainerMini}>
        <CustomTouchableOpacity onPress={togglePlayingStatus} style={styles.CircularWrapper}>
          <View style={styles.MusicControlButton}>
            <CustomImage
              source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon']}
              style={styles.MusicControlIcon}
              contentFit={'contain'}
            />
          </View>
          <CircularProgress
            ref={animatedCircularRef}
            size={14}
            width={2}
            value={0}
            tintColor={colors.palette.orange}
            backgroundColor={colors.palette.whiteO1}
          />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity hitSlop={styles.HitSlopText} onPress={onPress}>
          <CustomText style={styles.TitleTextMini}>{title}</CustomText>
        </CustomTouchableOpacity>
      </View>
    )
  } else {
    return (
      <View style={styles.ContainerLarge}>
        <View style={styles.SpecialSeriesMusicElement}>
          <View style={styles.BlurView}>
            <View style={styles.IconWrapper}>
              {
                imageUri
                  ? <View style={styles.IconView}><CustomImage source={{ uri: imageUri }} style={styles.Icon} /></View>
                  : null
              }
              <CustomText style={styles.TitleTextLarge}>{title}</CustomText>
            </View>
            <CustomTouchableOpacity hitSlop={styles.HitSlop} onPress={togglePlayingStatus}>
              <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon']} style={styles.MusicBiggerControlIcon} />
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    )
  }
})

export const CustomAudio = {
  Player: PlayerComponent,
  Progress: ProgressComponent,
  Manager: Audio
}

CustomAudio.Manager.setAudioModeAsync({
  playsInSilentModeIOS: false,
  interruptionModeIOS: InterruptionModeIOS.MixWithOthers,
})
