import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef } from 'react'
import { Easing, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { BlurView } from 'expo-blur'

import { useStores } from '@models'
import { colors } from '@theme'
import { Device, images, Storage, AudioPlayer, SoundType, getAudioManager } from '@utils'

import { CustomImage } from '../custom-image/custom-image'
import { styles } from './audio-player-component.style'

interface NpsMusicPlaceholderProps {
  playerType?: "mini" | 'large' | 'hidden'
  audio?: SoundType
  loops?: number,
  tag?: string
  onPress?: () => void
}

const audioManager = { current: null }
const audioAdapter = { current: null }

export const AudioPlayerComponent: FunctionComponent<NpsMusicPlaceholderProps> = observer((props) => {

  const store = useStores()

  const { playerType = 'mini', audio, loops = -1, tag, onPress } = props
  const { title, isPlaying, forcePause, totalDuration, currentTime, currentAudioPlaying } = store.AudioPlayerStore

  const isHidden = playerType === 'hidden'
  const isMiniPlayer = playerType === 'mini'

  const animatedCircularRef = useRef(null)
  const progressInterval = useRef(null)

  const togglePlayingStatus = () => {
    store.AudioPlayerStore.setPlaying(!isPlaying)
  }

  const playPauseMusic = async (play: boolean, force = false) => {
    if (isHidden || force) {
      if (play) {
        audioAdapter.current = audioManager.current?.play()
      } else {
        await audioManager.current?.pause()
      }
    }
  }

  const addProgressListener = () => {
    if (!progressInterval.current) {
      progressInterval.current = setInterval(async() => {
        const progress = Math.round(await audioManager.current?.getProgress() as number)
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
      await playPauseMusic(isPlaying && !forcePause)
    })()
  }, [isPlaying, forcePause])

  useEffect(() => {
    if (isMiniPlayer && isPlaying && !forcePause) {
      addProgressListener()
    } else {
      removeProgressListener()
    }
  }, [isMiniPlayer, isPlaying, forcePause])

  useEffect(() => {
    (async() => {
      if (audio) {
        if (audio !== store.AudioPlayerStore.currentAudioPlaying && audioAdapter.current) {
          await audioManager.current?.stop(audioAdapter.current)
          store.AudioPlayerStore.setCurrentAudioPlaying(audio)
        }
        audioManager.current = AudioPlayer.getAudioManager(audio)
        if (audioManager.current) {
          // audioManager.current.setNumberOfLoops(loops)

          store.AudioPlayerStore.setTitle(audioManager.current.getTitle())
          store.AudioPlayerStore.setTotalDuration(Math.round(audioManager.current.getTotalDuration()))
        }
      } else if (audioManager.current) {
        await playPauseMusic(isPlaying && !forcePause, true)
      }
    })()
  }, [])

  useEffect(() => {
    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
        progressInterval.current = null
      }
      if (isMiniPlayer) {
        audioManager.current.stop(audioAdapter.current)
      }
    }
  }, [])

  if (isHidden) {
    return null
  } else if (isMiniPlayer) {
    return (
      <View style={styles.ContainerMini}>
        <TouchableOpacity activeOpacity={0.6} onPress={togglePlayingStatus} style={styles.CircularWrapper}>
          <View style={styles.MusicControlButton}>
            <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon'] } style={styles.MusicControlIcon} />
          </View>
          <AnimatedCircularProgress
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
          <BlurView style={styles.BlurView} tint={'dark'} intensity={Device.isAndroid ? 145 : 80}>
            <View style={styles.IconWrapper} >
              <View style={styles.IconView}>
                <CustomImage source={images[audioManager.current?.getIcon()]} style={styles.Icon} />
              </View>
              <Text style={styles.TitleTextLarge}>{title}</Text>
            </View>
            <TouchableOpacity hitSlop={styles.HitSlop} onPress={togglePlayingStatus}>
              <CustomImage source={images[isPlaying ? 'image_pause_icon' : 'image_play_icon'] } style={styles.MusicBiggerControlIcon} />
            </TouchableOpacity>
          </BlurView>
        </View>
      </View>
    )
  }

})
