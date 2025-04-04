import React, { useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CustomLottieView } from '../custom-lottie-view'
import { Lotties } from '@assets'
import { Device, ExpoAudioPlayer, Logger } from '@utils'
import { CustomView } from '../custom-native-components'
import { styles } from './poker-tv-transition.styles'
import { Sound } from 'expo-av/build/Audio'

export const PokerTvTransition: React.FC = observer(() => {
  const store = useStores()
  const pokerTvAudioConfig = store.AppStaticConfigStore.pokerTvConfig?.audio
  const audio = useRef<Sound | null>(null)

  const handleAudioEnd = async () => {
    try {
      audio.current && (await audio.current?.unloadAsync())
    } catch (e) {
      Logger.log('[poker tv] unable to stop sound', JSON.stringify(e))
    }
  }

  const playTransitionAudio = async (): Promise<void> => {
    try {
      await ExpoAudioPlayer.stop()
      await ExpoAudioPlayer.stopAllLocalSounds()
      const audioSound = await ExpoAudioPlayer.loadLocalAudio({ uri: store.AppStaticConfigStore.pokerTvConfig?.audio?.url }, false)
      audio.current = audioSound
      audio.current && audio.current.playAsync?.()
      audio.current?.setOnPlaybackStatusUpdate((status: ObjectType) => {
        if (status?.didJustFinish) {
          handleAudioEnd()
        }
      })
    } catch (e) {
      Logger.log('[poker tv] unable to play sound', JSON.stringify(e))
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
        resizeMode='cover'
        source={Lotties.PokerTvTransition}
        style={styles.Lottie}
        autoPlay
        loop={false}
        onAnimationFinish={() => store.PokerTvStore.setShowPokerTvTransition(false)}
      />
    </CustomView>
  )
})
