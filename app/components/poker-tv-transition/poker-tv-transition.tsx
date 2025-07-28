import React, { useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CustomLottieView } from '../custom-lottie-view'
import { Lotties } from '@assets'
import { ExpoAudioPlayer, Logger, Sound } from '@utils'
import { CustomView } from '../custom-native-components'
import { styles } from './poker-tv-transition.styles'

export const PokerTvTransition: React.FC = observer(() => {
  const store = useStores()
  const pokerTvAudioConfig = store.AppStaticConfigStore.pokerTvConfig?.audio
  const audio = useRef<Sound>(undefined)

  const handleAudioEnd = async (): Promise<void> => {
    try {
      await audio.current?.unloadAsync()
    } catch (e) {
      Logger.log('PokerTvTransition::handleAudioEnd - unable to stop sound', JSON.stringify(e))
    }
  }

  const playTransitionAudio = async (): Promise<void> => {
    try {
      await ExpoAudioPlayer.pauseAllSounds()
      const soundObject = await ExpoAudioPlayer.loadSound(store.AppStaticConfigStore.pokerTvConfig?.audio?.url, true, false)
      audio.current = soundObject?.sound
      audio.current?.setOnPlaybackStatusUpdate((status) => {
        if (status?.isLoaded && status.didJustFinish) {
          handleAudioEnd()
        }
      })
    } catch (e) {
      Logger.log('PokerTvTransition::playTransitionAudio - unable to play sound', JSON.stringify(e))
    }
  }

  useEffect(() => {
    store.AudioPlayerStore.setPlayHomeLaunchSound(false)
    pokerTvAudioConfig?.enabled && playTransitionAudio()
    return (): void => {
      pokerTvAudioConfig?.enabled && handleAudioEnd()
    }
  }, [])

  return (
    <CustomView style={styles.Container}>
      <CustomLottieView
        resizeMode="cover"
        source={Lotties.PokerTvTransition}
        style={styles.Lottie}
        autoPlay
        loop={false}
        onAnimationFinish={() => store.PokerTvStore.setShowPokerTvTransition(false)}
      />
    </CustomView>
  )
})
