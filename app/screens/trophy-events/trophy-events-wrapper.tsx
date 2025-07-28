import React, { useCallback, useRef } from 'react'
import { TrophyEvents } from '@baazi-games/pb-trophy-cabinet/src/screens/trophy-events'
import { ExpoAudioPlayer, trackEventCleverTap, Sound } from '@utils'
import { useStores } from '@models'
import { Api } from '@services'
import { SoundAssets } from '@assets'

export const TrophyEventsWrapper: React.FC = () => {

  const store = useStores()
  const soundRef = useRef<Sound>(undefined)

  const loadAndPlaySound = useCallback(async (name: string) => {
    console.log(`Playing sound: ${name}`)
    try {
      if (name === 'cleanUp' && soundRef.current) {
        await soundRef.current.unloadAsync()
        soundRef.current = undefined
        return
      }

      switch (name) {
        case 'background': {
          const soundObject = await ExpoAudioPlayer.loadSound(SoundAssets.trophyCabinetBgMusic.uri, true, true, { volume: 0.08 })
          soundRef.current = soundObject?.sound
          break
        }
        default:
          console.log(`Invalid sound name: ${name}`)
          return
      }

    } catch (error) {
      console.log('Error playing sound:', error)
    }
  }, [])

  const triggerEvent = (eventName: string, extraParams: any = {}): void => {
    trackEventCleverTap(
      eventName,
      store.AuthStore,
      extraParams
    )
  }

  const fetchAllTrophies = async () => {
    const response = await Api.getAllTrophies()
    return response.msg
  }

  return <TrophyEvents triggerEvent={triggerEvent} loadAndPlaySound={loadAndPlaySound} fetchAllTrophies={fetchAllTrophies}/>
}
