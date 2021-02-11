import React, { FunctionComponent as Component, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native'
import * as Progress from 'react-native-progress'
import { CardView, IconAvatar, LottieView, SwipeModal } from '@components'
import { styles } from './poker-modal-player-details.styles'
import { colors } from '@theme'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { NotesInput } from './poker-modal-player-notes'
import { PlayerInfo } from './poker-modal-player-info'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { translate } from '../../i18n'

const colorLiterals = [
  colors.palette.white,
  colors.palette.yellowE3,
  colors.palette.orange23,
  colors.palette.red45,
  colors.palette.pink87,
  colors.palette.blueBF,
  colors.palette.turquoiseBF,
]

const screenId = 'PokerModal.PlayerDetails'

const modalContentKeys = {
  'VPIP': {
    header: 'accountApi.voluntarilyPutInPotHeader',
    description: 'accountApi.voluntarilyPutInPotMessages'
  },
  'PFR': {
    header: 'accountApi.preFlopRaiseHeader',
    description: 'accountApi.preFlopRaiseMessage'
  },
  '3-BET': {
    header: 'accountApi.threeBetHeader',
    description: 'accountApi.threeBetMessage'
  },
  'FOLD TO 3-BET': {
    header: 'accountApi.foldToThreeBetHeader',
    description: 'accountApi.foldToThreeBetMessage'
  },
  'C-BET': {
    header: 'accountApi.cBetHeader',
    description: 'accountApi.cBetMessage'
  },
  'FOLD TO C-BET': {
    header: 'accountApi.foldTocBetHeader',
    description: 'accountApi.foldTocBetMessage'
  },
  'STEAL': {
    header: 'accountApi.stealHeader',
    description: 'accountApi.stealMessage'
  },
  'CHECK/RAISE': {
    header: 'accountApi.checkRaiseHeader',
    description: 'accountApi.checkRaiseMessage'
  },
  'WSD': {
    header: 'accountApi.wonShowdownHeader',
    description: 'accountApi.wonShowdownMessage'
  },
  'WTSD': {
    header: 'accountApi.wentToShowdownHeader',
    description: 'accountApi.wentToShowdownMessage'
  }
}

export const PokerModalPlayerDetails: Component = observer(() => {
  const store = useStores()
  const { getMyCareerStats, isStatsLoading, cashPercentage, tournamentPercentage, noStatisticFound } = store.MyCareerStore
  const table = store.PokerTables.activeTable

  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)
  const gameState = useGameState(tableIndex)

  const { seatId, isVisible } = store.PokerTables.showOpponentModal
  const { userSeatId, userSeats } = gameState.state || { userSeatId: -1, userSeats: [] }
  const userInfo = userSeats.find(user => user.seatId === seatId)
  const { level, avatarId, username, userId, city, stateName, device } = userInfo || {}
  const isOpponent = seatId !== userSeatId

  const playerInfoModalRef = useRef(null)
  const notesInputModalRef = useRef(null)
  const initialPlayerNote = useRef('')
  const playerNote = useRef('')
  const currentUserName = useRef('')
  const activeColorIndex = useRef(0)
  const playerNoteRef = useRef<TextInput>(null)
  const colorRefs = useRef([]).current
  const playerNoteTextRef = useRef(null)
  const editNotesEnabled = useRef(true)
  const lottiesRef = useRef([]).current
  const commonModal = useRef(null)

  const setPlayerNote = useRef(note => {
    playerNote.current = note || ''
    playerNoteRef.current && playerNoteRef.current.setNativeProps({ text: playerNote.current })
    playerNoteTextRef.current && playerNoteTextRef.current.setNativeProps({ text: playerNote.current })
  }).current

  const setColorActive = useRef(index => {
    if (index >= 0) {
      if (index >= 1)
        colorRefs[index] && colorRefs[index].setNativeProps({ opacity: 1 })

      if (index !== activeColorIndex.current)
        colorRefs[activeColorIndex.current] && colorRefs[activeColorIndex.current].setNativeProps({ opacity: 0 })

      activeColorIndex.current = index

      const color = colorLiterals[activeColorIndex.current] || colors.palette.whiteFF
      playerNoteRef.current && playerNoteRef.current.setNativeProps({ style: { color } })
      playerNoteTextRef.current && playerNoteTextRef.current.setNativeProps({ style: { color } })
    }
  }).current

  const editPlayerNotes = useRef(() => {
    if (!editNotesEnabled.current) {
      notesInputModalRef.current && notesInputModalRef.current.show()
      playerInfoModalRef.current && playerInfoModalRef.current.hide()
      editNotesEnabled.current = true
    }
  }).current

  const showPlayerInfo = useRef(() => {
    setPlayerNote(initialPlayerNote.current)
    if (editNotesEnabled.current) {
      playerInfoModalRef.current && playerInfoModalRef.current.show()
      notesInputModalRef.current && notesInputModalRef.current.hide()
      editNotesEnabled.current = false
    }
  }).current

  const hideModal = useRef(() => {
    editNotesEnabled.current = true
    playerInfoModalRef.current && playerInfoModalRef.current.hide()
    notesInputModalRef.current && notesInputModalRef.current.hide()
    store.PokerTables.setShowOpponentModal({ isVisible: false })
  }).current

  const savePlayerNotes = useCallback(async () => {
    if (table) {
      const color = activeColorIndex.current === 0 ? 0 : colorLiterals[activeColorIndex.current]
      const data = await table.c.updatePlayerNotes(
        currentUserName.current,
        playerNote.current,
        color, seatId)
      gameState.setState(tableIndex, { userNotes: [...data.userNotes] })
    }

    initialPlayerNote.current = playerNote.current
    showPlayerInfo()
  }, [table, seatId])

  const getPlayerNote = useCallback(() => {
    const playerNotes = gameState.state.userNotes
    if (playerNotes && playerNotes.length && username) {
      const playerNote = playerNotes.find(playerNote => playerNote.username === username)
      const { message = '', color = colorLiterals[0] } = playerNote || { }
      initialPlayerNote.current = message || ''
      setPlayerNote(message)
      // default color come as 0 type string
      // eslint-disable-next-line eqeqeq
      setColorActive(color == 0 ? 0 : colorLiterals.findIndex(cl => color === cl))
    } else {
      setPlayerNote('')
    }
  }, [username, gameState.state.userNotes])

  const emojiHandler = useCallback(async (emojiId) => {
    // Not able to access table.c inside for some reason, it shows table.c is undefined/null
    // table.c.sendEmoji(emojiId)

    hideModal()
    await store.PokerTables.activeTable.c.sendEmoji(emojiId)

  }, [store.PokerTables.activeTable])

  useEffect(() => {
    if (isVisible) {
      const gameType = gameState.state?.isTourney ? 'tournament' : 'cash'
      colorRefs[activeColorIndex.current] && colorRefs[activeColorIndex.current].setNativeProps({ opacity: 1 })
      playerInfoModalRef.current.setStasticsLoader()
      showPlayerInfo()
      getPlayerNote()
      getMyCareerStats(screenId, gameType, userId)
    } else {
      editNotesEnabled.current = true
      playerInfoModalRef.current && playerInfoModalRef.current.hide()
    }
  }, [isVisible])

  useEffect(() => {
    if (isVisible && !isStatsLoading[screenId]) {
      if (noStatisticFound) {
        playerInfoModalRef.current.setStasticsData({})
      } else {
        playerInfoModalRef.current.setStasticsData(gameState.state?.isTourney ? tournamentPercentage : cashPercentage)
      }
    }
  }, [isStatsLoading[screenId]])

  useEffect(() => {
    currentUserName.current = username
    playerInfoModalRef.current.setUserName(username)
    notesInputModalRef.current.setUserName(username)
  }, [username])

  useEffect(() => {
    playerInfoModalRef.current.setIsOpponent(isOpponent)
  }, [isOpponent])

  useEffect(() => {
    playerInfoModalRef.current.setUserLevel(level)
  }, [level])

  useEffect(() => {
    playerInfoModalRef.current.setUserCity(city)
  }, [city])

  useEffect(() => {
    playerInfoModalRef.current.setUserState(stateName)
  }, [stateName])

  useEffect(() => {
    playerInfoModalRef.current.setUserDevice(device)
  }, [device])

  useEffect(() => {
    playerInfoModalRef.current.setAvatarId(avatarId)
  }, [avatarId])

  const onInfoIconPress = useRef(field => {
    field = field.toUpperCase()
    const { header = '', description = '' } = modalContentKeys[field] || {}
    if (header && description) {
      commonModal.current.show({
        message: translate(description).replaceAll('**', ''),
        header: translate(header)
      })
    }
  }).current

  return (
    <>
      <PlayerInfo
        ref={playerInfoModalRef}
        hideModal={hideModal}
        editPlayerNotes={editPlayerNotes}
        colorLiterals={colorLiterals}
        setColorActive={setColorActive}
        playerNotesHandler={savePlayerNotes}
        emojiHandler={emojiHandler}
        playerNoteTextRef={playerNoteTextRef}
        colorRefs={colorRefs}
        lottiesRef={lottiesRef}
        onInfoIconPress={onInfoIconPress}
      />

      <NotesInput
        ref={notesInputModalRef}
        showPlayerInfo={showPlayerInfo}
        setPlayerNote={setPlayerNote}
        playerNotesHandler={savePlayerNotes}
        playerNoteRef={playerNoteRef}
      />
      <PokerModalCommon ref={commonModal} />
    </>
  )
})
