import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'

import { convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { GAME_LIST_TYPE } from '@constants'

import { PlayerInfo } from './poker-modal-player-info'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { EmojiPreset } from '@assets'

interface PokerModalPlayerDetailsProps {
}

interface PokerModalPlayerDetailsRef {
  show: (seatId: number, gameState) => void
  hide: () => void
}

export const PokerModalTutorialPlayerDetails = forwardRef((props: PokerModalPlayerDetailsProps, ref: ForwardedRef<PokerModalPlayerDetailsRef>) => {
  const store = useStores()
  const currentUserSeatId = useRef(null)
  const currGameState = useRef(null)

  // Emojis Sorting
  const emojiClickCounter = useRef(store.PokerTables.emojiUsed.counter)
  const emojis = [...EmojiPreset.emojis].sort(
    (a, b) => store.PokerTables.emojiUsed[`emojiId-${b.id}`] - store.PokerTables.emojiUsed[`emojiId-${a.id}`],
  )
  const [emojiData, setEmojiData] = useState(emojis)

  // Throwables Sorting
  const throwableClickCounter = useRef(store.PokerTables.throwableUsed.counter)
  const throwables = [...EmojiPreset.tutorialThrowObjects].sort(
    (a, b) => store.PokerTables.throwableUsed[`emojiId-${b.id}`] - store.PokerTables.throwableUsed[`emojiId-${a.id}`],
  )
  const [throwableData, setThrowableData] = useState(throwables)

  const playerInfoModalRef = useRef(null)
  const currentUserId = useRef(0)
  const currentUserName = useRef('')

  const showPlayerInfo = useRef(() => {
    playerInfoModalRef?.current?.show()
  }).current

  const hide = useRef(() => {
    playerInfoModalRef?.current?.hide()
  }).current

  const hideModal = () => {
    const { currentlyActiveListenerTutorial } = store.AppStateStore

    !currentlyActiveListenerTutorial && hide()
  }

  const onEmojiPress = useCallback(
    (smilyId: number) => {
      hide()
      store.PokerTables.activeTable.c.sendEmoji({ smilyId, seatId: 1 })
      store.PokerTables.activeTable.c.userActionPerformed('playerDetails')
      store.PokerTables.activeTable.c.fireAnimationEvent('table-hide-hand-pointer', { userActionPerformed: false })
    },
    [store.PokerTables.activeTable],
  )

  const onThrowingObjectPress = useCallback(
    (objectId: number) => {
      hide()
      const userSeatId = currGameState.current.userSeatId
      store.PokerTables.activeTable.c.throwObject({ toSeatId: currentUserSeatId.current, fromSeatId: userSeatId, objectId })
      store.PokerTables.activeTable.c.userActionPerformed('opponentDetails')
      store.PokerTables.activeTable.c.fireAnimationEvent('table-hide-hand-pointer', { userActionPerformed: false })
    },
    [store.PokerTables.activeTable],
  )

  const setData = async (seatId) => {
    const { userSeatId, isTourney, gameBigBlind, userSeats, userSeated, gameAnonymous, isZoomGame = false } = currGameState.current

    const userInfo = userSeats.find((user) => user.seatId === seatId)

    const { userId, username, level, avatarId, activeAvatar, avatarExternalImage, location, device, stake } = userInfo || {}

    const stakeInKLC = convertNumberToCommasKLC(stake, false, true, false)
    const stakeInBB = PokerGameUtils.getFormattedGameBalance(stake, gameBigBlind, true)

    if (emojiClickCounter.current !== store.PokerTables.emojiUsed.counter) {
      // Sorting out most frequent emojis to show in front in modal
      emojiClickCounter.current = store.PokerTables.emojiUsed.counter
      setEmojiData(
        [...EmojiPreset.emojis].sort(
          (a, b) => store.PokerTables.emojiUsed[`emojiId-${b.id}`] - store.PokerTables.emojiUsed[`emojiId-${a.id}`],
        ),
      )
    }

    if (throwableClickCounter.current !== store.PokerTables.throwableUsed.counter) {
      // Sorting out most frequent throwables to show in front in modal
      throwableClickCounter.current = store.PokerTables.throwableUsed.counter
      setThrowableData(
        [...EmojiPreset.throwingObjects].sort(
          (a, b) => store.PokerTables.throwableUsed[`emojiId-${b.id}`] - store.PokerTables.throwableUsed[`emojiId-${a.id}`],
        ),
      )
    }

    const isOpponent = userSeatId !== seatId

    const table = store.PokerTables.activeTable
    const isAllInFold = table?.c?.roomProperties?.gameType === GAME_LIST_TYPE.All_IN_OR_FOLD

    playerInfoModalRef.current.setPlayerInfoData({
      userId,
      username,
      level,
      avatarId,
      activeAvatar,
      avatarExternalImage,
      stake,
      stakeInBB,
      stakeInKLC,
      isOpponent,
      device: gameAnonymous && isOpponent ? '' : device,
      location: gameAnonymous && isOpponent ? '' : location,
      isAnonymous: gameAnonymous,
      isTourney,
      throwingObjectsEnabled: userSeated,
      isAllInFold,
    })

    currentUserId.current = userId
    currentUserName.current = username
    showPlayerInfo()
  }

  const show = async (seatId: number, gameState: any) => {
    currentUserSeatId.current = seatId
    currGameState.current = gameState

    setData(seatId)
  }

  useImperativeHandle(ref, () => ({ show, hide, onThrowingObjectPress, onEmojiPress }))

  return (
    <PlayerInfo
      ref={playerInfoModalRef}
      hideModal={hideModal}
      onEmojiPress={onEmojiPress}
      onThrowingObjectPress={onThrowingObjectPress}
      emojiData={emojiData}
      throwingObjects={throwableData}
    />
  )
})
