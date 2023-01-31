import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { Easing } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { AudioPlayer, SoundType } from '@utils'

import { CircularProgress } from '../circular-progress'

interface MusicPlaceholderProps {
  playerType?: 'mini' | 'large' | 'hidden'
  audio?: SoundType | string
  loops?: number
  tag?: string
  isMainPlayer?: boolean
  onPress?: () => void
  children?: any
  childStyling?: any
  childProgressSize?: number
}

let audioManager = null
let audioAdapter = null
let currentAudio = null

export const CustomAudioPlayerComponent = observer(
  forwardRef((props: MusicPlaceholderProps, ref) => {
    const store = useStores()
    const { colors } = useTheme()

    const { playerType = 'mini', audio, isMainPlayer = false, children, childStyling, childProgressSize, onPress } = props

    const { shouldPlayTutorialAudio, stop, totalDuration, currentTime, playOnLaunch } = store.CustomAudioPlayerStore

    const isMiniPlayer = playerType === 'mini'

    const animatedCircularRef = useRef(null)
    const progressInterval = useRef(null)

    const onEnd = async () => {
      await audioManager?.stop(audioAdapter)
      store.CustomAudioPlayerStore.setPlaying(false)
      store.CustomAudioPlayerStore.setCurrentTime(0)
    }

    const playAudio = async () => {
      audioAdapter = audioManager?.play(onEnd)
      store.CustomAudioPlayerStore.setPlaying(true)
      store.CustomAudioPlayerStore.setTitle(audioManager?.getTitle())
      store.CustomAudioPlayerStore.setTotalDuration(Math.floor(audioManager?.getTotalDuration()))
    }

    const pauseAudio = async () => {
      await audioManager?.pause()
    }

    const stopAudio = async () => {
      await audioManager?.stop(audioAdapter)
    }

    const loadAudio = async () => {
      await stopAudio()
      audioManager = AudioPlayer.getAudioManager(audio as SoundType)
      if (audioManager) {
        store.CustomAudioPlayerStore.setTitle(audioManager.getTitle())
        store.CustomAudioPlayerStore.setTotalDuration(Math.round(audioManager.getTotalDuration()))
      }
    }

    const addProgressListener = () => {
      if (!progressInterval.current) {
        progressInterval.current = setInterval(async () => {
          const progress = Math.round((await audioManager?.getProgress()) as number)
          store.CustomAudioPlayerStore.setCurrentTime(progress)
        }, 1000)
      }
    }

    const removeProgressListener = () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
        progressInterval.current = null
      }
    }

    const resetAudio = async () => {
      removeProgressListener()
      store.CustomAudioPlayerStore.setPlaying(false)
      store.CustomAudioPlayerStore.setCurrentTime(0)
      await stopAudio()
    }

    const setAudioVolume = (volume?: number) => {
      audioManager?.setVolume(volume)
    }

    useEffect(() => {
      animatedCircularRef.current?.animate((currentTime / totalDuration) * 100, 1, Easing.linear)
    }, [currentTime, totalDuration])

    useEffect(() => {
      if (shouldPlayTutorialAudio) {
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
    }, [isMiniPlayer, shouldPlayTutorialAudio, totalDuration])

    useEffect(() => {
      if (audio) {
        currentAudio = audio
        loadAudio()
      }
    }, [audio])

    useEffect(() => {
      (async () => {
        if (stop) {
          await stopAudio()
          store.CustomAudioPlayerStore.setStop(false)
        }
      })()
    }, [stop])

    useEffect(() => {
      if (isMainPlayer && playOnLaunch) {
        store.CustomAudioPlayerStore.setPlaying(true)
      }

      return () => {
        removeProgressListener()
        if (isMainPlayer) {
          resetAudio()
        }
      }
    }, [])

    useImperativeHandle(ref, () => ({
      loadAudio,
      play: playAudio,
      pause: pauseAudio,
      stop: stopAudio,
      resetAudio,
      setAudioVolume,
    }))
    return children ? (
      <>
        {children}
        <CircularProgress
          ref={animatedCircularRef}
          style={childStyling}
          size={childProgressSize}
          width={3}
          value={0}
          tintColor={colors.palette.green646}
          backgroundColor={colors.palette.transparent}
        />
      </>
    ) : null
  }),
)
