import React, { FunctionComponent, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Easing, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { colors } from '@theme'
import { Device, images, Storage, AudioPlayer, SoundType, getAudioManager } from '@utils'

import { CustomImage } from '../custom-image/custom-image'
import { CustomBlur } from '../custom-blur/custom-blur'
import { styles } from './audio-player-component.style'
import { CustomAnimatedCircularProgress } from '../animated-cicular-progress/animated-cicular-progress'

interface NpsMusicPlaceholderProps {
  playerType?: "mini" | 'large' | 'hidden'
  audio?: SoundType
  loops?: number,
  tag?: string
  onPress?: () => void
}

let audioManager = null
let audioAdapter = null
let currentAudio = null

export const AudioPlayerComponent: FunctionComponent<NpsMusicPlaceholderProps> = observer((props, ref) => {

  const store = useStores()

  const { playerType = 'mini', audio, loops = -1, tag, onPress } = props
  const { title, isPlaying, forcePause, stop, totalDuration, currentTime, currentAudioPlaying } = store.AudioPlayerStore
  const isAppMinimized = store.isAppMinimized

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
    (async () => {
      if (isPlaying && !forcePause && !isAppMinimized) {
        playAudio()
      } else {
        pauseAudio()
      }
    })()
  }, [isPlaying, forcePause, isAppMinimized])

  useEffect(() => {
    if (isMiniPlayer && isPlaying && !forcePause) {
      addProgressListener()
    } else {
      removeProgressListener()
    }
  }, [isMiniPlayer, isPlaying, forcePause])

  useEffect(() => {
    (async() => {
      if (audio && audio !== currentAudio) {
        currentAudio = audio
        await loadAudio()
      }
    })()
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
    (async () => {
      if (isMiniPlayer) {
        store.AudioPlayerStore.setPlaying(true)
      }
      return async () => {
        if (progressInterval.current) {
          clearInterval(progressInterval.current)
          progressInterval.current = null
        }
        if (isMiniPlayer) {
          await stopAudio()
        }
      }
    })()
  }, [])

  useImperativeHandle(ref, () => ({ loadAudio, play: playAudio, pause: pauseAudio, stop: stopAudio }))

  if (isHidden) {
    return null
  } else if (isMiniPlayer) {
    return (
      <View style={styles.ContainerMini}>
        <TouchableOpacity activeOpacity={0.6} onPress={togglePlayingStatus} style={styles.CircularWrapper}>
          <View style={styles.MusicControlButton}>
            <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon'] } style={styles.MusicControlIcon} />
          </View>
          <CustomAnimatedCircularProgress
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
        <TouchableOpacity hitSlop={styles.HitSlopText} activeOpacity={0.6} onPress={onPress} >
          <Text style={styles.TitleTextMini}>{title}</Text>
        </TouchableOpacity>
      </View>
    )
  } else {
    return (
      <View style={styles.ContainerLarge}>
        <View style={styles.SpecialSeriesMusicElement}>
          <CustomBlur style={styles.BlurView} tint={'dark'} intensity={Device.isAndroid ? 145 : 80}>
            <View style={styles.IconWrapper} >
              <View style={styles.IconView}>
                <CustomImage source={images[audioManager?.getIcon()]} style={styles.Icon} />
              </View>
              <Text style={styles.TitleTextLarge}>{title}</Text>
            </View>
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={togglePlayingStatus}>
              <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon'] } style={styles.MusicBiggerControlIcon} />
            </TouchableOpacity>
          </CustomBlur>
        </View>
      </View>
    )
  }

}, {
  forwardRef: true
})
