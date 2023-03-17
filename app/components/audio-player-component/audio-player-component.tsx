import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { Easing, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { AudioPlayer, images, SoundType } from '@utils'

import { CircularProgress } from '../circular-progress'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { makeStyles } from './audio-player-component.style'

interface MusicPlaceholderProps {
  playerType?: 'mini' | 'large' | 'hidden'
  audio?: SoundType | string
  loops?: number
  tag?: string
  isMainPlayer?: boolean
  onPress?: () => void
}

let audioManager = null
let audioAdapter = null
let currentAudio = null

export const AudioPlayerComponent = observer(forwardRef((props: MusicPlaceholderProps, ref) => {

  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { playerType = 'mini', audio, isMainPlayer = false, onPress } = props

  const { title, shouldPlayAudio, isPlaying, stop, totalDuration, currentTime, playOnLaunch } = store.AudioPlayerStore
  const { specialThemeAnthemConfig } = store.AppStaticConfigStore

  const isHidden = playerType === 'hidden'
  const isMiniPlayer = playerType === 'mini'

  const animatedCircularRef = useRef(null)
  const progressInterval = useRef(null)

  const togglePlayingStatus = () => {
    store.AudioPlayerStore.setPlaying(!isPlaying)
  }
  const onEnd = async () => {
    await audioManager?.stop(audioAdapter)
    store.AudioPlayerStore.setPlaying(false)
    store.AudioPlayerStore.setCurrentTime(0)
  }

  const playAudio = async () => {
    audioAdapter = audioManager?.play(onEnd)
    store.AudioPlayerStore.setTitle(audioManager?.getTitle())
    store.AudioPlayerStore.setTotalDuration(Math.round(audioManager?.getTotalDuration()))
  }

  const pauseAudio = async () => {
    await audioManager?.pause()
  }

  const stopAudio = async () => {
    if (audioManager && audioAdapter) {
      await audioManager?.stop(audioAdapter)
    }
  }

  const loadAudio = async () => {
    await stopAudio()
    audioManager = AudioPlayer.getAudioManager(audio as SoundType)
    // audioManager.setNumberOfLoops(loops)
    if (audioManager) {
      store.AudioPlayerStore.setTitle(audioManager.getTitle())
      store.AudioPlayerStore.setTotalDuration(Math.round(audioManager.getTotalDuration()))
      if (shouldPlayAudio) {
        playAudio()
      }
    }
  }

  const addProgressListener = () => {
    if (!progressInterval.current) {
      progressInterval.current = setInterval(async() => {
        const progress = Math.round((await audioManager?.getProgress()) as number)
        store.AudioPlayerStore.setCurrentTime(progress)
      }, 1000)
    }
  }

  const removeProgressListener = () => {
    if (progressInterval.current) {
      clearInterval(progressInterval.current)
      progressInterval.current = null
    }
  }

  useEffect(() => {
    animatedCircularRef.current?.animate((currentTime / totalDuration) * 100, 1, Easing.quad)
  }, [currentTime, totalDuration])

  useEffect(() => {
    if (shouldPlayAudio) {
      playAudio()
      if (isMiniPlayer) {
        addProgressListener()
      } else {
        removeProgressListener()
      }
    } else {
      removeProgressListener()
      pauseAudio()
    }
  }, [isMiniPlayer, shouldPlayAudio])

  useEffect(() => {
    if ((audio && audio !== currentAudio && specialThemeAnthemConfig?.enabled) || !audioManager || !audioAdapter) {
      currentAudio = audio
      loadAudio()
    }
  }, [audio])

  useEffect(() => {
    (async() => {
      if (stop) {
        await stopAudio()
        store.AudioPlayerStore.setStop(false)
      }
    })()
  }, [stop])

  useEffect(() => {
    if (isMainPlayer && playOnLaunch) {
      store.AudioPlayerStore.setPlaying(true)
    }

    return () => {
      removeProgressListener()
      if (isMainPlayer) {
        store.AudioPlayerStore.setPlaying(false)
        store.AudioPlayerStore.setCurrentTime(0)
        stopAudio()
      }
    }
  }, [])

  // Home Screen NPS videos slider if playing
  const { homeScreenNpsVideoSliderPlaying } = store.AppStateStore
  useEffect(() => {
    if (homeScreenNpsVideoSliderPlaying) {
      store.AudioPlayerStore.setPlaying(false)
    }
  }, [homeScreenNpsVideoSliderPlaying])

  useImperativeHandle(ref, () => ({ loadAudio, play: playAudio, pause: pauseAudio, stop: stopAudio }))

  if (isHidden || !specialThemeAnthemConfig?.enabled) {
    return null
  } else if (isMiniPlayer) {
    return (
      <View style={styles.ContainerMini}>
        <CustomTouchableOpacity onPress={togglePlayingStatus} style={styles.CircularWrapper}>
          <View style={styles.MusicControlButton}>
            <CustomImage
              source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon']}
              style={styles.MusicControlIcon}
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
              <View style={styles.IconView}>
                <CustomImage source={images[audioManager?.getIcon()]} style={styles.Icon} />
              </View>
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

}))
