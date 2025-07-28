import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { Easing, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { Audio, InterruptionModeIOS } from 'expo-av'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { ExpoAudioPlayer, images, SoundObject, TRACK_EVENTS, trackEventCleverTapWithJustExtraParams } from '@utils'

import { CircularProgress } from '../circular-progress'
import { CustomImage, CustomPressable, CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { makeStyles } from './audio-player-component.style'

interface MusicPlaceholderProps {
  audioUri: string
  isLooping?: boolean
}

export const PlayerComponent = observer(forwardRef((props: MusicPlaceholderProps, ref) => {

  const store = useStores()

  const { audioUri, isLooping = false } = props

  const { shouldPlayAudio, playOnLaunch } = store.AudioPlayerStore

  const audioRef = useRef<SoundObject>(undefined)
  const isLoaded = useRef(false)
  const isPlayingAudio = useRef(false)

  const playAudio = useRef(() => ExpoAudioPlayer.playSound(audioUri)).current

  const pauseAudio = useRef(() => ExpoAudioPlayer.pauseSound(audioUri)).current

  const stopAudio = useRef(() => ExpoAudioPlayer.stopSound(audioUri)).current

  const loadAudio = async (audioUrl: string): Promise<void> => {
    audioRef.current = await ExpoAudioPlayer.loadSound(audioUrl, false, isLooping, { volume: 0.3 })
    const status = audioRef.current?.status
    if (status?.isLoaded && audioRef.current && isPlayingAudio.current) {
      isLoaded.current = true
      store.AudioPlayerStore.setTotalDuration(status.durationMillis || 0)
      playAudio()
    }
  }

  const setProgressListener = (): void => {
    audioRef.current?.sound?.setOnPlaybackStatusUpdate((progress) => {
      if (progress.isLoaded) {
        if (progress.didJustFinish) {
          stopAudio()
          store.AudioPlayerStore.setCurrentTime(0)
          store.AudioPlayerStore.setPlaying(false)
        } else {
          store.AudioPlayerStore.setCurrentTime(progress.positionMillis)
        }
      }
    })
  }

  const removeProgressListener = (): void => {
    ExpoAudioPlayer.removeSoundProgressListener(audioUri)
  }

  useEffect(() => {
    (async (): Promise<void> => {
      if (shouldPlayAudio && audioUri) {
        isPlayingAudio.current = true
        isLoaded.current ? playAudio() : await loadAudio(audioUri)
        setProgressListener()
      } else {
        isPlayingAudio.current = false
        if (isLoaded.current) {
          pauseAudio()
          removeProgressListener()
        }
      }
    })()
  }, [shouldPlayAudio, audioUri])

  useEffect(() => {
    if (playOnLaunch) {
      store.AudioPlayerStore.setPlaying(true)
    }

    return (): void => {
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
  const { isPlaying, playOnLaunch, totalDuration, currentTime } = store.AudioPlayerStore

  const isMiniPlayer = type === 'mini'

  const animatedCircularRef = useRef(null)

  const togglePlayingStatus = (): void => {
    trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.APP_HOMEPAGE_MUSIC, { state: isPlaying ? 'pause' : 'play' })
    store.AudioPlayerStore.setHardAction(!isPlaying)
    store.AudioPlayerStore.setPlaying(!isPlaying)
  }

  useEffect(() => {
    animatedCircularRef.current?.animate((currentTime / totalDuration) * 100, 1, Easing.quad)
  }, [currentTime, totalDuration])

  useEffect(() => {
    store.AudioPlayerStore.setPlaying(playOnLaunch)
  }, [])

  if (isMiniPlayer) {
    return (
      <CustomPressable onPress={onPress || togglePlayingStatus} style={styles.ContainerMini}>
        <View style={styles.CircularWrapper}>
          <CustomImage
            source={images[isPlaying ? 'image_pause_icon_black' : 'image_play_icon_black']}
            style={styles.MusicControlIcon}
            contentFit={'contain'}
          />
          <CircularProgress
            ref={animatedCircularRef}
            size={10}
            width={2}
            value={0}
            tintColor={colors.palette.blue06}
            backgroundColor={colors.palette.whiteO1}
          />
        </View>
        <CustomText style={styles.TitleTextMini}>{title}</CustomText>
      </CustomPressable>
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
  interruptionModeIOS: InterruptionModeIOS.MixWithOthers
})
