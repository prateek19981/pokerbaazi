import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CheckboxButtonGlow, CustomText, CustomTouchableOpacity } from '@components'
import { toPosition, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { PokerModalJoinWaitingListProps } from './poker-modal-join-waiting-list.props'
import { styles } from './poker-modal-join-waiting-list.styles'
import { useStores } from '@models'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'

const WAITING_LIST_TEXT = 'Join Wait List'
const FIND_ME_A_SEAT_TEXT = 'Find me a seat'

export const PokerModalJoinWaitingList = observer(forwardRef((props: PokerModalJoinWaitingListProps, ref) => {
  const { table, handleJoinSimilarTable } = props
  const store = useStores()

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
  }, [],)

  const setData = useRef(waitingListDetails => {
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

  const show = useRef((data) => {
    start(true)
    setData(data)
  }).current

  const hide = useRef(() => start(false)).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onJoinWaitListPress = useCallback(() => {
    table.c.joinWaitingList(!isChecked)
    if (!isChecked) {
      trackEventCleverTap(TRACK_EVENTS.JOIN_WAIT_LIST, store.AuthStore, { table_id: table?.id, big_blind: table?.c?.gameState?.gameBigBlind })
    }
    setChecked(!isChecked)
  }, [isChecked])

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
      isTournament: gameState?.isTourney,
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
          title={`Join Wait List`}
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
