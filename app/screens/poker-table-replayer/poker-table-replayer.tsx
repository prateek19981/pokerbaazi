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

import { parseAPIHandHistory, PokerTableReplayer as PTReplayer, transformHandHistory } from '../../hand-replayer'
import { getGameListName, getGameNameType, getUserAvatar } from './utils'

import { CrossIconSize, styles } from './poker-table-replayer.styles'

const Config: any = {
  Device,
  Logger
}

interface PokerTableReplayerProps {
  route: {
    params: {
      index?: number
      handHistoryList?: any[]
      isAPIHandHistory: boolean
      tableId: any
      gameName: any
      miniGamesTypeId: any
    }
  }
}

export const PokerTableReplayer: React.FC<PokerTableReplayerProps> = ({ route }) => {

  const index = route?.params?.index ?? -1
  const handHistoryList = route?.params?.handHistoryList ?? []
  const isAPIHandHistory = route?.params?.isAPIHandHistory ?? false
  const gameName = route?.params?.gameName

  const navigation = useNavigation()
  const [tableVisible, setTableVisible] = useState(false)
  const [currentHandIndex, setCurrentHandIndex] = useState(index)
  const [handDetails, setHandDetails] = useState(null)
  const [loading, setLoading] = useState(false)

  const store = useStores()
  const { userNickname, avatarId } = store.AuthStore
  Config.AvatarImages = getUserAvatar(avatarId)

  function getCommonEventParams() {
    return {
      big_blind: handDetails?.roomProperty?.bigBlind,
      list_type: getGameListName(gameName),
      game_type: route?.params?.miniGamesTypeId || '',
      table_id: route?.params?.tableId || '',
      hand_id: handDetails?.handId,
    }
  }

  function handleClosePress() {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_CLOSED, store.AuthStore, getCommonEventParams())

    // In case of Player launched from PokerTable Hand History,
    // navigation.goBack() was causing issue and hiding Hand History Modal
    // navigation.navigate works fine with params hideHandHistoryModal:false
    isAPIHandHistory ? navigation.goBack() : navigation.navigate('PokerTableMain', { hideHandHistoryModal: false })
  }

  function playHandIndex(index: number) {
    setCurrentHandIndex(index)
  }

  function handlePreviousPress() {
    if (currentHandIndex > 0) {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_NAVIGATION_CLICKED, store.AuthStore, {
        ...getCommonEventParams(),
        action: 'previous'
      })

      playHandIndex(currentHandIndex - 1)
    }
  }

  function handleNextPress() {
    if (currentHandIndex < handHistoryList.length - 1) {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_NAVIGATION_CLICKED, store.AuthStore, {
        ...getCommonEventParams(),
        action: 'next'
      })

      playHandIndex(currentHandIndex + 1)
    }
  }

  function handleActionPress(action: string) {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_NAVIGATION_CLICKED, store.AuthStore, {
      ...getCommonEventParams(),
      action
    })
  }

  function handleRoundPress(round: string) {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_BETTING_ROUND_BUTTON_CLICK, store.AuthStore, {
      ...getCommonEventParams(),
      betting_round: round
    })
  }

  async function updateHandHistoryDetails() {
    try {
      setLoading(true)
      let hand = handHistoryList?.[currentHandIndex]

      if (isAPIHandHistory) { // if Hand history is from api
        const { handId } = hand
        const type = API_GAME_NAME_TYPES[gameName] || 'tournament'
        await store.GamingHistoryStore.getHandHistoryDetail(type, handId)
        const { detailList, summaryList } = store.GamingHistoryStore.handsData[handId]
        hand = parseAPIHandHistory(hand, detailList, summaryList)
      }
      setHandDetails(transformHandHistory(hand, userNickname, avatarId))
    } catch (e) {
      Logger.error('Handplayer -> updateHandHistoryDetails error', e)
      setHandDetails(null)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (tableVisible) {
      updateHandHistoryDetails()
    }
  }, [currentHandIndex, tableVisible, handHistoryList, gameName])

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
    }, []),
  )

  const disableNext = currentHandIndex === handHistoryList.length - 1
  const disablePrev = currentHandIndex === 0

  return (
    <View style={styles.Container}>
      <StatusBar barStyle={'light-content'} />
      {handDetails && tableVisible && (
        <>
          <PTReplayer
            key={handDetails.roomProperty.numberOfSeats} // needs to recreate hand player if number of seats changes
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
