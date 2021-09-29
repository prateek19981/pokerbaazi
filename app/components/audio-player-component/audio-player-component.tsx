import React, { useEffect, useImperativeHandle, useRef } from 'react'
import { Easing, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { colors } from '@theme'
import { AudioPlayer, images, SoundType } from '@utils'
import { config } from '@config'

import { CircularProgress } from '../animated-circular-progress'
import { CustomImage } from '../custom-image'

import { styles } from './audio-player-component.style'

interface MusicPlaceholderProps {
  playerType?: "mini" | 'large' | 'hidden'
  audio?: SoundType
  loops?: number
  tag?: string
  isMainPlayer?: boolean
  onPress?: () => void
}

let audioManager = null
let audioAdapter = null
let currentAudio = null

export const AudioPlayerComponent = observer((props: MusicPlaceholderProps, ref) => {

  const store = useStores()

  const { playerType = 'mini', audio, isMainPlayer = false, onPress } = props

  const { title, isPlaying, forcePause, stop, totalDuration, currentTime } = store.AudioPlayerStore
  const isAppMinimized = store.isAppMinimized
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
    store.AudioPlayerStore.setTitle(audioManager.getTitle())
    store.AudioPlayerStore.setTotalDuration(Math.round(audioManager.getTotalDuration()))
  }

  const pauseAudio = async () => {
    await audioManager?.pause()
  }

  const stopAudio = async () => {
    await audioManager?.stop(audioAdapter)
  }

  const loadAudio = async () => {
    await stopAudio()
    audioManager = AudioPlayer.getAudioManager(audio)
    // audioManager.setNumberOfLoops(loops)
    if (audioManager) {
      store.AudioPlayerStore.setTitle(audioManager.getTitle())
      store.AudioPlayerStore.setTotalDuration(Math.round(audioManager.getTotalDuration()))
    }
  }

  const addProgressListener = () => {
    if (!progressInterval.current) {
      progressInterval.current = setInterval(async() => {
        const progress = Math.round(await audioManager?.getProgress() as number)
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
    animatedCircularRef.current && animatedCircularRef.current.animate((currentTime / totalDuration) * 100, 1, Easing.quad)
  }, [currentTime, totalDuration])

  useEffect(() => {
    if (isPlaying && !forcePause && !isAppMinimized && specialThemeAnthemConfig?.enabled) {
      playAudio()
    } else {
      pauseAudio()
    }
  }, [isPlaying, forcePause, isAppMinimized, specialThemeAnthemConfig?.enabled])

  useEffect(() => {
    if (isMiniPlayer && isPlaying && !forcePause) {
      addProgressListener()
    } else {
      removeProgressListener()
    }
  }, [isMiniPlayer, isPlaying, forcePause])

  useEffect(() => {
    (async() => {
      if (audio && audio !== currentAudio && specialThemeAnthemConfig?.enabled) {
        currentAudio = audio
        await loadAudio()
      }
    })()
  }, [audio])

  useEffect(() => {
    (async() => {
      if (stop || !specialThemeAnthemConfig?.enabled) {
        await stopAudio()
        store.AudioPlayerStore.setStop(false)
      }
    })()
  }, [stop, specialThemeAnthemConfig?.enabled])

  useEffect(() => {
    if (isMainPlayer) {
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

  useImperativeHandle(ref, () => ({ loadAudio, play: playAudio, pause: pauseAudio, stop: stopAudio }))

  if (isHidden || !specialThemeAnthemConfig?.enabled) {
    return null
  } else if (isMiniPlayer) {
    return (
      <View style={styles.ContainerMini}>
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={togglePlayingStatus} style={styles.CircularWrapper}>
          <View style={styles.MusicControlButton}>
            <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon'] } style={styles.MusicControlIcon} />
          </View>
          <CircularProgress
            size={28}
            width={2}
            fill={0}
            rotation={0}
            ref={(ref) => { animatedCircularRef.current = ref }}
            style={styles.AnimatedProgress}
            tintColor={colors.palette.orange}
            backgroundColor={colors.palette.whiteO1}
          />
        </TouchableOpacity>
        <TouchableOpacity hitSlop={styles.HitSlopText} activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={onPress} >
          <Text style={styles.TitleTextMini}>{title}</Text>
        </TouchableOpacity>
      </View>
    )
  } else {
    return (
      <View style={styles.ContainerLarge}>
        <View style={styles.SpecialSeriesMusicElement}>
          <View style={styles.BlurView}>
            <View style={styles.IconWrapper} >
              <View style={styles.IconView}>
                <CustomImage source={images[audioManager?.getIcon()]} style={styles.Icon} />
              </View>
              <Text style={styles.TitleTextLarge}>{title}</Text>
            </View>
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={togglePlayingStatus}>
              <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon'] } style={styles.MusicBiggerControlIcon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  }

}, { forwardRef: true })
