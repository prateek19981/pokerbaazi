import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/core'
import { Device } from '@baazi-games/rn-utils-device'

import { ActiveTableBadge, CustomText, Icon, StatusBar } from '@components'
import { API_GAME_NAME_TYPES } from '@constants'
import { useStores } from '@models'
import { Logger } from '@services'
import { colors } from '@theme'
import { trackCustomEventFirebase, TRACK_EVENTS } from '@utils'

import {
  parseAPIHandHistory,
  PokerTableReplayer as PTReplayer,
  transformHandHistory,
  parseAPIResponseHandHistory
} from '@baazi-games/pb-hand-replayer'
import { getGameListName, getGameNameType, getUserAvatar } from './utils'

import { CrossIconSize, styles } from './poker-table-replayer.styles'

const Config: any = {
  Device,
  Logger
}

interface RouteParams {
  index?: number
  handHistoryList?: any[]
  isAPIHandHistory: boolean
  isPokerShotsHandHistory: boolean
  tableId: any
  gameName: any
  miniGamesTypeId: any
  handData: any
  numberOfSeats?: number
  isInteractiveRitEnabled?: boolean
}

interface PokerTableReplayerProps {
  route: {
    params: RouteParams
  }
}

export const PokerTableReplayer: React.FC<PokerTableReplayerProps> = ({ route }) => {
  const index = route?.params?.index ?? -1

  const { handHistoryList, handData, isAPIHandHistory, isPokerShotsHandHistory, gameName, numberOfSeats, isInteractiveRitEnabled } = route?.params || {}

  const navigation = useNavigation()
  const [tableVisible, setTableVisible] = useState(false)
  const [currentHandIndex, setCurrentHandIndex] = useState(index)
  const [handDetails, setHandDetails] = useState(null)
  const [loading, setLoading] = useState(false)

  const store = useStores()
  const { userNickname, avatarId, activeAvatar, avatarExternalImage } = store.AuthStore
  const { handReplayerConfig } = store.AppStaticConfigStore
  Config.AvatarImages = getUserAvatar(avatarId)

  const getCommonEventParams = () => ({
    big_blind: handDetails?.roomProperty?.bigBlind,
    list_type: getGameListName(gameName),
    game_type: route?.params?.miniGamesTypeId || '',
    table_id: route?.params?.tableId || '',
    hand_id: handDetails?.handId
  })

  const handleClosePress = () => {
    // In case of Player launched from PokerTable Hand History,
    // navigation.goBack() was causing issue and hiding Hand History Modal
    // navigation.navigate works fine with params hideHandHistoryModal:false
    isAPIHandHistory || isPokerShotsHandHistory
      ? navigation.goBack()
      : navigation.navigate('PokerTableMain', { hideHandHistoryModal: false })
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_CLOSED, store.AuthStore, getCommonEventParams())
  }

  const playHandIndex = (index: number) => {
    setCurrentHandIndex(index)
  }

  const handlePreviousPress = () => {
    if (currentHandIndex > 0) {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_NAVIGATION_CLICKED, store.AuthStore, {
        ...getCommonEventParams(),
        action: 'previous'
      })

      playHandIndex(currentHandIndex - 1)
    }
  }

  const handleNextPress = () => {
    if (currentHandIndex < (handHistoryList?.length || 0) - 1) {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_NAVIGATION_CLICKED, store.AuthStore, {
        ...getCommonEventParams(),
        action: 'next'
      })

      playHandIndex(currentHandIndex + 1)
    }
  }

  const handleActionPress = (action: string) => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_NAVIGATION_CLICKED, store.AuthStore, {
      ...getCommonEventParams(),
      action
    })
  }

  const handleRoundPress = (round: string) => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_BETTING_ROUND_BUTTON_CLICK, store.AuthStore, {
      ...getCommonEventParams(),
      betting_round: round
    })
  }

  const updateHandHistoryDetails = async () => {
    try {
      setLoading(true)
      let hand = handHistoryList?.[currentHandIndex] || handData

      if (isAPIHandHistory) {
        // if Hand history is from api
        const { handId, gameId, tournamentTypeId } = hand
        const type = API_GAME_NAME_TYPES[gameName] || 'tournament'
        const handDetailResponse = await store.GamingHistoryStore.getHandHistoryDetail(type, handId, gameId, tournamentTypeId)
        const { detailList, summaryList } = handDetailResponse
        hand = parseAPIHandHistory({ ...handDetailResponse, ...hand }, detailList, summaryList)
      } else if (isPokerShotsHandHistory) {
        hand = parseAPIResponseHandHistory(handData)
      }
      setHandDetails(transformHandHistory(hand, userNickname, avatarId, activeAvatar, avatarExternalImage))
    } catch (e) {
      Logger.error('Hand Player -> updateHandHistoryDetails error', e)
      setHandDetails(null)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (tableVisible) {
      updateHandHistoryDetails()
    }
  }, [currentHandIndex, tableVisible, handHistoryList, gameName, handData])

  useEffect(() => {
    setCurrentHandIndex(index)
  }, [index, tableVisible])

  useFocusEffect(
    useCallback(() => {
      Logger.info('Hand Replayer Screen Focus')
      setTableVisible(true)

      return () => {
        Logger.info('Hand Replayer Screen Hide')
        setLoading(false)
        setTableVisible(false)
        setHandDetails(null)
      }
    }, [])
  )

  const disableNext = !handHistoryList?.length || currentHandIndex === handHistoryList?.length - 1
  const disablePrev = !handHistoryList?.length || currentHandIndex === 0
  // Statements after ?? are fallback until data is available in hand history and other API
  const seats = numberOfSeats ?? (getGameNameType(gameName) === 'AOF' ? 4 : handDetails?.roomProperty?.numberOfSeats)

  return (
    <View style={styles.Container}>
      <StatusBar barStyle={'light-content'} />
      {handDetails && tableVisible && (
        <>
          <PTReplayer
            key={handDetails.roomProperty?.numberOfSeats} // needs to recreate hand player if number of seats changes
            handDetails={handDetails}
            onNextPress={handleNextPress}
            onPreviousPress={handlePreviousPress}
            disableNext={disableNext}
            disablePrev={disablePrev}
            config={Config}
            style={styles.HandPlayer}
            gameNameType={getGameNameType(gameName)}
            onRoundPress={handleRoundPress}
            onActionPress={handleActionPress}
            sharingEnabled={handReplayerConfig?.sharingEnabled}
            numberOfSeats={seats}
            isInteractiveRitEnabled={isInteractiveRitEnabled}
          />
          <ActiveTableBadge handReplayer style={styles.ActiveTableStyle} />
        </>
      )}
      <View style={styles.HandIdContainer}>
        <CustomText style={styles.HandIdTitle}>Hand ID</CustomText>
        <CustomText style={styles.HandIdText}>{handDetails?.handId}</CustomText>
      </View>
      <Icon name="header-cross" size={CrossIconSize} style={styles.CrossIcon} onPress={handleClosePress} />
      {loading && <ActivityIndicator style={styles.Loading} color={colors.palette.blue81B} size="large" />}
    </View>
  )
}
