import React, { forwardRef, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CheckboxButtonGlow, CustomText, CustomTouchableOpacity } from '@components'
import { GameLobbyUtils, toPosition, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { PokerModalJoinWaitingListData, PokerModalJoinWaitingListProps, PokerModalJoinWaitingListRef, UserBalanceInfo } from './poker-modal-join-waiting-list.props'
import { styles } from './poker-modal-join-waiting-list.styles'
import { useStores } from '@models'
import { BUY_IN_OPTIONS } from '../../../../models/poker-tables'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'

const WAITING_LIST_TEXT = 'Join Wait List'
const FIND_ME_A_SEAT_TEXT = 'Find me a seat'

export const PokerModalJoinWaitingList = observer(forwardRef((props: PokerModalJoinWaitingListProps, ref: Ref<PokerModalJoinWaitingListRef>) => {
  const { table, buyInRef, handleJoinSimilarTable } = props
  const store = useStores()
  const defaultBuyInPreference = store.PokerTables.pokerTableSettings.currentSettings.buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]
  const isDefaultBuyInEnabled = store.AppStaticConfigStore.gameSettingsConfig?.defaultBuyinEnabled

  const { isJoinSimilarInProgress } = store.PokerTables

  const [isChecked, setChecked] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [message, setMessage] = useState(WAITING_LIST_TEXT)

  const start = useCallback((show: boolean) => {
    if (show) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
      setChecked(false)
    }
  }, [])

  const setData = useRef((waitingListDetails: PokerModalJoinWaitingListData) => {
    const position = waitingListDetails.userPosition + 1
    const count = waitingListDetails.usersCount
    let text: string
    if (position) {
      text = `You are ${toPosition(position)} in line`
    } else {
      text = `${count} player${count === 1 ? '' : 's'} in line`
    }
    setMessage(text)
    setChecked(waitingListDetails.joined)
  }).current

  const show = useRef((data: PokerModalJoinWaitingListData) => {
    start(true)
    setData(data)
  }).current

  const hide = useRef(() => start(false)).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onJoinWaitList = useCallback((amount = null) => {
    table.c?.joinWaitingList(!isChecked, amount)
    if (!isChecked) {
      trackEventCleverTap(TRACK_EVENTS.JOIN_WAIT_LIST, store.AuthStore, { table_id: table?.id, big_blind: table?.c?.gameState?.gameBigBlind })
    }
    setChecked(!isChecked)
    if (amount !== null) buyInRef?.current && buyInRef?.current.hide()
  }, [isChecked, table?.id])

  const onJoinWaitListPress = useCallback(async () => {
    const gameState = table?.c?.gameState
    if (!gameState?.isPracticeGame && store.AppStateStore.shouldShowRGModal()) {
      store.AppStateStore.showRGModal(true, undefined, gameState.gameSmallBlind, gameState.gameBigBlind, gameState.gameId)
      return
    }

    const { isRestricted } = store.AppStateStore.getUserStateRestrictedInfo()
    if (!gameState?.isPracticeGame && isRestricted) {
      GameLobbyUtils.showStateBannedError()
      return
    }

    if (!defaultBuyInPreference?.isSelected && !isChecked && table.newGameEngine && !table.isTableAllInFold && isDefaultBuyInEnabled) {
      const result: UserBalanceInfo = await table.c?.getUserBalanceInfo()
      if (result.success) {
        gameState.gameMaxBuyIn = result.maxBuyIn
        gameState.gameMinBuyIn = result.minBuyIn
        gameState.userStake = result.balance
      }
      result.success && buyInRef?.current && buyInRef?.current.show(gameState, gameState.seatId, table.tableIndex, false, 0, true, onJoinWaitList)
    } else {
      onJoinWaitList()
    }
  }, [isChecked, table.newGameEngine, table.isTableAllInFold, isDefaultBuyInEnabled, defaultBuyInPreference?.isSelected])

  const onJoinSimilarPress = useRef(() => {
    const gameState = table?.c?.gameState
    trackEventCleverTap(TRACK_EVENTS.FIND_ME_A_SEAT_EVENT, store.AuthStore, {
      miniGameTypeId: store.PokerTables.activeTable?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney
    })
    handleJoinSimilarTable()
  }).current

  if (!isVisible) {
    return null
  }

  return (
    <View style={styles.Container}>
      <CheckboxButtonGlow
        containerStyle={styles.Button}
        isChecked={isChecked}
        title={WAITING_LIST_TEXT}
        onPress={onJoinWaitListPress}
      />
      <CustomText style={styles.WaitingListText}>{message}</CustomText>
      {table?.newGameEngine
        ? <CustomTouchableOpacity style={[styles.JoinSimilarButton, isJoinSimilarInProgress && styles.JoinSimilarButtonDisabled]} onPress={onJoinSimilarPress} disabled={isJoinSimilarInProgress}>
          {isJoinSimilarInProgress
            ? <ActivityIndicator color={colors.palette.white} />
            : <CustomText style={styles.JoinSimilarText}>{FIND_ME_A_SEAT_TEXT}</CustomText>
          }
        </CustomTouchableOpacity>
        : null
      }
    </View>
  )
}))

PokerModalJoinWaitingList.displayName = 'PokerModalJoinWaitingList'
