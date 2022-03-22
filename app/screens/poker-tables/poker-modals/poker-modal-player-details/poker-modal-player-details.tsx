import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { TextInput } from 'react-native'

import { convertNumberToCommasKLC, TRACK_EVENTS, trackCustomEvent } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { SNACKBAR_STATUS } from '@constants'
import { config } from '@config'

import { PlayerInfo } from './poker-modal-player-info'
import { NotesInput } from './poker-modal-player-notes'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { useGameState } from '../../poker-table-main/poker-table-main-state'
import Preset from './poker-modal-player-details.presets'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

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

interface PokerModalPlayerDetailsProps {
  componentsRef: SharedComponentsRef
}

interface PokerModalPlayerDetailsRef {
  show: (seatId: number, gameState) => void
  hide: () => void
}

export const PokerModalPlayerDetails = forwardRef((props: PokerModalPlayerDetailsProps, ref: ForwardedRef<PokerModalPlayerDetailsRef>) => {
  const store = useStores()
  const currentUserSeatId = useRef(null)
  const currGameState = useRef(null)

  // Emojis Sorting
  const emojiClickCounter = useRef(store.PokerTables.emojiUsed.counter)
  const emojis = [...Preset.lotties].sort(
    (a, b) => store.PokerTables.emojiUsed[`emojiId-${b.id}`] - store.PokerTables.emojiUsed[`emojiId-${a.id}`],
  )
  const [emojiData, setEmojiData] = useState(emojis)

  // Throwables Sorting
  const throwableClickCounter = useRef(store.PokerTables.throwableUsed.counter)
  const throwables = [...Preset.throwingObjects].sort(
    (a, b) => store.PokerTables.throwableUsed[`emojiId-${b.id}`] - store.PokerTables.throwableUsed[`emojiId-${a.id}`],
  )
  const [throwableData, setThrowableData] = useState(throwables)

  const playerInfoModalRef = useRef(null)
  const notesInputModalRef = useRef(null)
  const initialPlayerNote = useRef('')
  const playerNote = useRef('')
  const currentUserId = useRef(0)
  const currentUserName = useRef('')
  const activeColorIndex = useRef(0)
  const playerNoteRef = useRef<TextInput>(null)
  const colorRefs = useRef([]).current
  const playerNoteTextRef = useRef(null)
  const editNotesEnabled = useRef(true)
  const commonModal = useRef(null)
  const { playerUserNotes } = useGameState()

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

    }
  }).current

  const editPlayerNotes = useRef(() => {
    if (!editNotesEnabled.current) {
      notesInputModalRef?.current && notesInputModalRef.current.show()
      playerInfoModalRef?.current && playerInfoModalRef.current.hide()
      editNotesEnabled.current = true
    }
  }).current

  const showPlayerInfo = useRef(() => {
    setPlayerNote(initialPlayerNote.current)
    if (editNotesEnabled.current) {
      playerInfoModalRef?.current && playerInfoModalRef.current.show()
      notesInputModalRef?.current && notesInputModalRef.current.hide()
      editNotesEnabled.current = false
    }
  }).current

  const hide = useRef(() => {
    editNotesEnabled.current = true
    playerInfoModalRef?.current && playerInfoModalRef.current.hide()
    notesInputModalRef?.current && notesInputModalRef.current.hide()
  }).current

  const updatePlayerNotes = useCallback(async (note: string, color: string) => {
    const table = store.PokerTables.activeTable
    if (table) {
      const userInfo = table.newGameEngine ? currentUserName.current : currentUserId.current
      const userNote = note === null && table.newGameEngine ? playerNote.current : note
      const selectedColor = activeColorIndex.current ? colorLiterals[activeColorIndex.current] : ''
      const noteColor = color === null && table.newGameEngine ? selectedColor : color
      const response = await table.c.updatePlayerNotes(userInfo, userNote, noteColor)
      if (response?.success) { return true }
    }
    store.ToasterStore.showSnackbar({
      id: screenId,
      status: SNACKBAR_STATUS.ERROR,
      error: 'pokerTable.playerNotesUpdateFail'
    })
    return false

  }, [])

  const onSavePlayerNotePress = useCallback(async () => {
    if (initialPlayerNote.current !== playerNote.current) {
      if (await updatePlayerNotes(playerNote.current, null)) {
        initialPlayerNote.current = playerNote.current
        showPlayerInfo()
      }
    } else {
      showPlayerInfo()
    }
  }, [])

  const onColorTagPress = useRef(async index => {
    if (index !== activeColorIndex.current) {
      setColorActive(index)
      const color = activeColorIndex.current ? colorLiterals[activeColorIndex.current] : ''
      await updatePlayerNotes(null, color)
    }
  }).current

  const getPlayerNote = useCallback(() => {
    const table = store.PokerTables.activeTable
    const userInfo = table?.newGameEngine ? currentUserName.current : currentUserId.current
    const note = playerUserNotes[userInfo]
    const { message = '', color = colorLiterals[0] } = note || {}
    initialPlayerNote.current = message || ''
    setPlayerNote(message)
    setColorActive(color ? colorLiterals.findIndex(cl => color === cl) : 0)

  }, [])

  const onEmojiPress = useCallback((emojiId: number) => {
    trackCustomEvent(TRACK_EVENTS.GAME_EMOJI_CLICKED, store.AuthStore, { emojiId: emojiId },)
    store.PokerTables.setEmojiFrequency(emojiId)
    hide()
    store.PokerTables.activeTable.c.sendEmoji(emojiId)
  }, [store.PokerTables.activeTable])

  const onThrowingObjectPress = useCallback((objectId: number) => {
    trackCustomEvent(TRACK_EVENTS.GAME_THROWABLE_CLICKED, store.AuthStore, { emojiId: objectId })
    store.PokerTables.setThrowableFrequency(objectId)
    hide()
    const userSeatId = currGameState.current.state.userSeatId
    store.PokerTables.activeTable.c.throwObject(userSeatId, currentUserSeatId.current, objectId)
  }, [store.PokerTables.activeTable])

  const setData = async (seatId) => {
    const { userSeatId, isTourney, gameId, gameBigBlind, userSeats, userSeated, gameAnonymous } = currGameState.current.state
    const table = store.PokerTables.activeTable

    const userInfo = userSeats.find(user => user.seatId === seatId)

    const { userId, username, level, avatarId, location, device, stake } = userInfo || {}
    const foldedUser = table.c.userList.findIndex((user) => user.userId === userId && user.state === 'fold')

    const stakeInKLC = convertNumberToCommasKLC(stake, false, true, false)
    const stakeInBB = store.PokerTables.getFormattedBalance(stake, gameBigBlind, isTourney, true)

    if (emojiClickCounter.current !== store.PokerTables.emojiUsed.counter) { // Sorting out most frequent emojis to show in front in modal
      emojiClickCounter.current = store.PokerTables.emojiUsed.counter
      setEmojiData([...Preset.lotties].sort((a, b) => store.PokerTables.emojiUsed[`emojiId-${b.id}`] - store.PokerTables.emojiUsed[`emojiId-${a.id}`]))
    }

    if (throwableClickCounter.current !== store.PokerTables.throwableUsed.counter) { // Sorting out most frequent throwables to show in front in modal
      throwableClickCounter.current = store.PokerTables.throwableUsed.counter
      setThrowableData([...Preset.throwingObjects].sort((a, b) => store.PokerTables.throwableUsed[`emojiId-${b.id}`] - store.PokerTables.throwableUsed[`emojiId-${a.id}`]))
    }

    const isOpponent = userSeatId !== seatId

    playerInfoModalRef.current.setPlayerInfoData({
      userId,
      username,
      level,
      avatarId,
      stake,
      stakeInBB,
      stakeInKLC,
      isOpponent,
      device: gameAnonymous && isOpponent ? '' : device,
      location: gameAnonymous && isOpponent ? '' : location,
      isAnonymous: gameAnonymous,
      isTourney: isTourney,
      throwingObjectsEnabled:
        !((table.newGameEngine && foldedUser !== -1 && userSeated) || !userSeated) &&
        config.ENABLED_BLOCKS.throwingObjects,
    })
    currentUserId.current = userId
    currentUserName.current = username
    notesInputModalRef.current.setUserName(username)
    showPlayerInfo()

    // Set player stats
    if (!isOpponent || !gameAnonymous) {

      const statsData = {
        careerStats: {},
        tourneyStats: isTourney ? {} : null // Here null mean tab will not be visible in cash game modal
      }

      // Setting blank Career stats before fetching the career stats
      playerInfoModalRef.current.setStatisticsData(statsData)

      const gameType = isTourney ? 'tournament' : 'cash'
      colorRefs[activeColorIndex.current] && colorRefs[activeColorIndex.current].setNativeProps({ opacity: 1 })
      getPlayerNote()
      const myCareerStats = await store.MyCareerStore.getMyCareerStats(screenId, gameType, [userId], [gameId], true) // last boolean parameter is for noToaster (snackbar/dialog)
      statsData['careerStats'] = myCareerStats?.[gameType]?.[userId]?.[gameId] || {}

      // Setting Career stats before fetching the tourney stats
      playerInfoModalRef.current.setStatisticsData(statsData)

      if (isTourney) {
        statsData['tourneyStats'] = await store.WinnersStore.fetchUserDetails(screenId, userId, true, ['top_scores', 'recent_activities', 'tournament_lifetime_details'])
        // Updating tourney stats
        playerInfoModalRef.current.setStatisticsData(statsData)
      }
    }
  }

  const show = async (seatId: number, gameState) => {
    currentUserSeatId.current = seatId
    currGameState.current = gameState

    setData(seatId)
  }

  const onInfoIconPress = useRef(field => {
    field = field.toUpperCase()
    const { header = '', description = '' } = modalContentKeys[field] || {}
    if (header && description) {
      commonModal?.current && commonModal.current.show({
        message: translate(description).replaceAll('**', ''),
        header: translate(header)
      })
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
      <>
        <PlayerInfo
          ref={playerInfoModalRef}
          hideModal={hide}
          editPlayerNotes={editPlayerNotes}
          colorLiterals={colorLiterals}
          onPressColorTag={onColorTagPress}
          onEmojiPress={onEmojiPress}
          onThrowingObjectPress={onThrowingObjectPress}
          emojiData={emojiData}
          playerNoteTextRef={playerNoteTextRef}
          colorRefs={colorRefs}
          onInfoIconPress={onInfoIconPress}
          throwingObjects={throwableData}
        />
        <NotesInput
          ref={notesInputModalRef}
          showPlayerInfo={showPlayerInfo}
          setPlayerNote={setPlayerNote}
          playerNotesHandler={onSavePlayerNotePress}
          playerNoteRef={playerNoteRef}
        />
        <PokerModalCommon ref={commonModal} />
      </>
  )
})
