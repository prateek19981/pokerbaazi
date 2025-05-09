import { TrophyAndCabinet } from '@baazi-games/pb-trophy-cabinet/src/screens/trophy-and-cabinet/trouphy-and-cabinate'
import { StoreRef, useStores } from '@models'
import { Api } from '@services'
import { generateBranchObjectLink, REDIRECTION_TYPE, trackEventCleverTap } from '@utils'
import { Audio } from 'expo-av'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useRef } from 'react'

interface TrophyCabinetWrapperProps {
  route: {
    params: {
      userId?: number
      userName?: number
    }
  }
}

export const TrophyCabinetWrapper: React.FC<TrophyCabinetWrapperProps> = observer(({ route }) => {
  const store = useStores()
  const { userId = StoreRef?.store?.AuthStore.userId, userName } = route.params
  const welcomeUrl = StoreRef?.store?.AppStaticConfigStore?.trophyCabinetConfig?.welcomeUrl || ''
  const isSelfUser = userId === store.AuthStore.userId
  const trophiesTutorialCount = store?.AppStateStore?.fsUserData?.trophiesTutorialCount || 0
  const soundRef = useRef<Audio.Sound | null>(null)

  const updateTutorialTrophiesCount = (): void => {
    store.AppStateStore.updateUserFireStoreData({ trophiesTutorialCount: trophiesTutorialCount + 1 })
  }

  const loadAndPlaySound = useCallback(async (name: string) => {
    try {
      if (name === 'cleanUp' && soundRef.current) {
        await soundRef.current.unloadAsync()
        soundRef.current = null
        return
      }

      const newSound = new Audio.Sound()
      let looping = false

      switch (name) {
        case 'background':
          {
            looping = true
            await newSound.loadAsync(require('./assets/bg-music.mp3'), { shouldPlay: true, isLooping: looping, volume: 0.08 })
            soundRef.current = newSound
          }
          break
        case 'pick':
          await newSound.loadAsync(require('./assets/trophy_picked.mp3'), { shouldPlay: true, volume: 1 })
          break
        case 'dropMetal':
          await newSound.loadAsync(require('./assets/drop_on_metal.mp3'), { shouldPlay: true, volume: 1 })
          break
        case 'dropWood':
          await newSound.loadAsync(require('./assets/trophy_dropped_on_wooden_cabinet.mp3'), { shouldPlay: true, volume: 1 })
          break
        default:
          console.log(`Invalid sound name: ${name}`)
          return
      }
    } catch (error) {
      console.log('Error playing sound:', error)
    }
  }, [])

  const triggerEvent = (eventName: string, extraParams: any = {}, type?: string): void => {
    trackEventCleverTap(eventName, store.AuthStore, extraParams)
  }

  const awardsAndCabinetShareCustomMetadata = {
    redirection_type: REDIRECTION_TYPE.SCREEN,
    redirection_url: 'TrophyAndCabinet',
    extra_params: JSON.stringify({
      userId: StoreRef.store?.AuthStore.userId
    })
  }

  const fetchUserCabinet = async () => {
    const response = await Api.getUserCabinetArrangement()
    return response.msg
  }

  const fetchOtherUserCabinet = async (payload: any) => {
    const response = await Api.getOtherUserCabinetArrangement(payload)
    return response.msg
  }

  const postUserCabinetArrangement = async (payload: any) => {
    await Api.postUserCabinetArrangement(payload)
  }

  const fetchTournamentAwardDetails = async (payload: any) => {
    const response = await Api.getAwardDetails(payload)
    return response.msg
  }

  return (
    <TrophyAndCabinet
      welcomeUrl={welcomeUrl}
      userId={userId}
      userName={userName}
      currentUserName={StoreRef.store?.AuthStore.userNickname}
      // isNetConnected={isNetworkConnected}
      isSelfUser={isSelfUser}
      trophiesTutorialCount={trophiesTutorialCount}
      updateTutorialTrophiesCount={updateTutorialTrophiesCount}
      triggerEvent={triggerEvent}
      loadAndPlaySound={loadAndPlaySound}
      generateBranchObjectLink={generateBranchObjectLink}
      awardsAndCabinetShareCustomMetadata={awardsAndCabinetShareCustomMetadata}
      fetchUserCabinet={fetchUserCabinet}
      fetchOtherUserCabinet={fetchOtherUserCabinet}
      postUserCabinetArrangement={postUserCabinetArrangement}
      fetchTournamentAwardDetails={fetchTournamentAwardDetails}
    />
  )
})
