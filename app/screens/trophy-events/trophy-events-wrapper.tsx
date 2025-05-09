import React, { useCallback, useRef } from 'react'
import { TrophyEvents } from '@baazi-games/pb-trophy-cabinet/src/screens/trophy-events'
import { trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { Audio } from 'expo-av'
import { Api } from '@services'

export const TrophyEventsWrapper: React.FC = () => {

  const store = useStores()
  const soundRef = useRef<Audio.Sound | null>(null)
  const newSound = new Audio.Sound()

  const loadAndPlaySound = useCallback(async (name: string) => {
    console.log(`Playing sound: ${name}`)
    try {
      if (name === 'cleanUp' && soundRef.current) {
        await soundRef.current.unloadAsync()
        soundRef.current = null
        return
      }

      let looping = false

      switch (name) {
        case 'background':
          looping = true
          await newSound.loadAsync(require('../trophy-and-cabinets/assets/bg-music.mp3'), { shouldPlay: true, isLooping: looping, volume: 0.08 })
          break
        default:
          console.log(`Invalid sound name: ${name}`)
          return
      }

      soundRef.current = newSound
    } catch (error) {
      console.log('Error playing sound:', error)
    }
  }, [])

  const triggerEvent = (eventName: string, extraParams: any = {}, type?: string): void => {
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
