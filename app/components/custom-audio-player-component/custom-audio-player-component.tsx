import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import RNSound from 'react-native-sound'
import resolveAssetSource from 'react-native/Libraries/Image/resolveAssetSource'

import { Easing } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { CircularProgress } from '../circular-progress'
import { Logger, Sentry } from '@services'

interface MusicPlaceholderProps {
  children?: any
  childStyle?: any
  childProgressSize?: number
}

let audioAdapter: RNSound = null
let filepath = null

export const CustomAudioPlayerComponent = observer(
  forwardRef((props: MusicPlaceholderProps, ref) => {
    const store = useStores()
    const { colors } = useTheme()

    const { children, childStyle, childProgressSize } = props

    const { shouldPlayTutorialAudio, totalDuration, currentTime } = store.CustomAudioPlayerStore

    const animatedCircularRef = useRef(null)
    const progressInterval = useRef(null)

    const stopAudio = useRef(async () => {
      audioAdapter?.stop()
    }).current

    const removeProgressListener = () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
        progressInterval.current = null
      }
    }

    const resetAudio = useRef(async () => {
      if (!audioAdapter) return
      removeProgressListener()
      stopAudio()
      audioAdapter = null
      filepath = null
      store.CustomAudioPlayerStore.setPlaying(false)
      store.CustomAudioPlayerStore.setCurrentTime(0)
    }).current

    const getTotalDuration = useRef(() => {
      return audioAdapter?.getDuration() || 0
    }).current

    const getProgress = async () => {
      return new Promise((resolve: FunctionType) => audioAdapter?.getCurrentTime(resolve))
    }

    const addProgressListener = () => {
      if (!progressInterval.current) {
        progressInterval.current = setInterval(async () => {
          const progress = Math.floor((await getProgress()) as number)
          store.CustomAudioPlayerStore.setCurrentTime(progress)
        }, 500)
      }
    }

    const loadLocalAudio = useRef(async (sound) => {
      let isLoaded = false
      try {
        const asset = resolveAssetSource(sound.file)
        filepath = asset ? asset.uri.replace('file://', '') : sound.file
        isLoaded = await new Promise((resolve, reject) => {
          audioAdapter = new RNSound(filepath, null, (error) => {
            if (error) {
              console.log(error)
              Sentry.log(`'[loadLocalAudio RNSound]': ${error}`)
              Logger.error('loadLocalAudio RNSound', error)
              audioAdapter = null
              resolve(false)
            } else {
              resolve(true)
            }
          })
        })
        if (isLoaded && audioAdapter) {
          audioAdapter.setCategory('Playback')
        } else {
          audioAdapter = null
        }
      } catch (error) {
        console.log(error)
        Sentry.log(`'[loadLocalAudio catch]': ${error}`)
        Logger.error('loadLocalAudio catch', error)
      }
      return isLoaded
    }).current

    const playAudio = useRef(async () => {
      if (!audioAdapter) return
      audioAdapter.play(resetAudio)
      store.CustomAudioPlayerStore.setPlaying(true)
      store.CustomAudioPlayerStore.setTotalDuration(Math.floor(getTotalDuration()))
    }).current

    const pauseAudio = useRef(async () => {
      audioAdapter?.pause()
    }).current

    const setVolume = useRef((volume?: number) => {
      audioAdapter?.setVolume(volume)
    }).current

    useEffect(() => {
      animatedCircularRef.current?.animate((currentTime / totalDuration) * 100, 1, Easing.linear)
    }, [currentTime, totalDuration])

    useEffect(() => {
      if (shouldPlayTutorialAudio) {
        addProgressListener()
      } else {
        removeProgressListener()
        pauseAudio()
      }
    }, [shouldPlayTutorialAudio, totalDuration])

    useImperativeHandle(ref, () => ({
      load: loadLocalAudio,
      play: playAudio,
      pause: pauseAudio,
      stop: stopAudio,
      resetAudio,
      setAudioVolume: setVolume,
    }))

    return children ? (
      <>
        {children}
        <CircularProgress
          ref={animatedCircularRef}
          style={childStyle}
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
