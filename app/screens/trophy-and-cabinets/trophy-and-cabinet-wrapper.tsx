import { TrophyAndCabinet } from '@baazi-games/pb-trophy-cabinet/src/screens/trophy-and-cabinet/trouphy-and-cabinate'
import { StoreRef, useStores } from '@models'
import { Api } from '@services'
import { ExpoAudioPlayer, generateBranchObjectLink, REDIRECTION_TYPE, trackEventCleverTap, Sound } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useRef } from 'react'
import { SoundAssets } from '@assets'
import { Logger } from '@baazi-games/rn-services-logger'
import { useFocusEffect } from '@react-navigation/core'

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
  const soundRef = useRef<Sound>(undefined)

  const updateTutorialTrophiesCount = (): void => {
    store.AppStateStore.updateUserFireStoreData({ trophiesTutorialCount: trophiesTutorialCount + 1 })
  }

  const loadAndPlaySound = useCallback(async (name: string) => {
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
        case 'pick':
          await ExpoAudioPlayer.loadSound(SoundAssets.trophyCabinetPicked.uri, true, false, { volume: 1 })
          break
        case 'dropMetal':
          await ExpoAudioPlayer.loadSound(SoundAssets.trophyCabinetDropOnMetal.uri, true, false, { volume: 1 })
          break
        case 'dropWood':
          await ExpoAudioPlayer.loadSound(SoundAssets.trophyCabinetDropOnWooden.uri, true, false, { volume: 1 })
          break
        default:
          Logger.log(`TrophyCabinetWrapper::loadAndPlaySound - Invalid sound name: ${name}`)
          return
      }
    } catch (error) {
      Logger.error(`TrophyCabinetWrapper::loadAndPlaySound - Error playing sound ${name}`, error)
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

  useFocusEffect(() => {
    store.AudioPlayerStore.setPlaying(false)
    return (): void => {
      store.AudioPlayerStore.setPlaying()
    }
  })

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
