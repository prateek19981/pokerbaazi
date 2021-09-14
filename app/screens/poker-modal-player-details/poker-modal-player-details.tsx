import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { TextInput } from 'react-native'
import { colors } from '@theme'
import { useStores } from '@models'
import { NotesInput } from './poker-modal-player-notes'
import { PlayerInfo } from './poker-modal-player-info'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { translate } from '@translate'
import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'
import Preset from './poker-modal-player-details.presets'
import { Sentry } from '@services'
import { SNACKBAR_STATUS } from '@constants'
import { convertNumberToCommasKLC } from '@utils'
import { useGameState } from '../poker-table-main/poker-table-main-state'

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

interface PokerModalPlayerDetails {
  componentsRef: SharedComponentsRef
}

interface PokerModalPlayerDetailsRef {
  show: (seatId: number, gameState) => void,
  hide: () => void
}

export const PokerModalPlayerDetails = forwardRef((props: PokerModalPlayerDetails, ref: ForwardedRef<PokerModalPlayerDetailsRef>) => {
  const store = useStores()
  const currentUserSeatId = useRef(null)
  const currGameState = useRef(null)
  const emojiClickCounter = useRef(store.PokerTables.emojiUsed.counter)
  const emojis = [...Preset.lottie].sort((a, b) => store.PokerTables.emojiUsed[`emojiId-${b.id}`] - store.PokerTables.emojiUsed[`emojiId-${a.id}`])
  const [emojiData, setEmojiData] = useState(emojis)
  const playerInfoModalRef = useRef(null)
  const notesInputModalRef = useRef(null)
  const initialPlayerNote = useRef('')
  const playerNote = useRef('')
  const currentUserId = useRef(0)
  const activeColorIndex = useRef(0)
  const playerNoteRef = useRef<TextInput>(null)
  const colorRefs = useRef([]).current
  const playerNoteTextRef = useRef(null)
  const editNotesEnabled = useRef(true)
  const lottiesRef = useRef([]).current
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
      if (!notesInputModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-details, method: editPlayerNotes, ref: notesInputModalRef, refValue: ${notesInputModalRef}`)
      }
      if (!playerInfoModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-details, method: editPlayerNotes, ref: playerInfoModalRef, refValue: ${playerInfoModalRef}`)
      }
      notesInputModalRef.current && notesInputModalRef.current.show()
      playerInfoModalRef.current && playerInfoModalRef.current.hide()
      editNotesEnabled.current = true
    }
  }).current

  const showPlayerInfo = useRef(() => {
    setPlayerNote(initialPlayerNote.current)
    if (editNotesEnabled.current) {
      if (!notesInputModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-details, method: showPlayerInfo, ref: notesInputModalRef, refValue: ${notesInputModalRef}`)
      }
      if (!playerInfoModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-details, method: showPlayerInfo, ref: playerInfoModalRef, refValue: ${playerInfoModalRef}`)
      }
      playerInfoModalRef.current && playerInfoModalRef.current.show()
      notesInputModalRef.current && notesInputModalRef.current.hide()
      editNotesEnabled.current = false
    }
  }).current

  const hide = useRef(() => {
    editNotesEnabled.current = true
    if (!notesInputModalRef?.current) {
      Sentry.log(`Screen: poker-modal-player-details, method: hide, ref: notesInputModalRef, refValue: ${notesInputModalRef}`)
    }
    if (!playerInfoModalRef?.current) {
      Sentry.log(`Screen: poker-modal-player-details, method: hide, ref: playerInfoModalRef, refValue: ${playerInfoModalRef}`)
    }
    playerInfoModalRef.current && playerInfoModalRef.current.hide()
    notesInputModalRef.current && notesInputModalRef.current.hide()
  }).current

  const updatePlayerNotes = useCallback(async (playerNote: string, color: string) => {
    const table = store.PokerTables.activeTable
    if (table) {
      const response = await table.c.updatePlayerNotes(currentUserId.current, playerNote, color)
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
    // const { userSeats, userNotes } = currGameState.current.state || { userSeatId: -1, userSeats: [], userNotes: [] }
    // const userInfo = userSeats.find(user => user.seatId === currentUserSeatId.current)
    // const { userId } = userInfo
    //
    // if (userNotes && userNotes.length && userId) {
    //   const playerNote = userNotes.find(playerNote => playerNote.userId === userId)
    //   const { message = '', color = colorLiterals[0] } = playerNote || { }
    //   initialPlayerNote.current = message || ''
    //   setPlayerNote(message)
    //   setColorActive(color ? colorLiterals.findIndex(cl => color === cl) : 0)
    // } else {
    //   setPlayerNote('')
    // }
    const note = playerUserNotes[currentUserId.current]
    const { message = '', color = colorLiterals[0] } = note || {}
    initialPlayerNote.current = message || ''
    setPlayerNote(message)
    setColorActive(color ? colorLiterals.findIndex(cl => color === cl) : 0)

  }, [])

  const emojiHandler = useCallback(async (emojiId) => {
    // Not able to access table.c inside for some reason, it shows table.c is undefined/null
    // table.c.sendEmoji(emojiId)
    store.PokerTables.setEmojiFrequency(emojiId)
    hide()
    await store.PokerTables.activeTable.c.sendEmoji(emojiId)

  }, [store.PokerTables.activeTable])

  const setData = (userInfo, isOpponent, isAnonymous = false) => {
    const { userId, username, level, avatarId, location, device, stake } = userInfo || { }
    const { isTourney, gameBigBlind } = currGameState.current.state
    const _stake = convertNumberToCommasKLC(stake, false, true, false)
    const stakeInBB = store.PokerTables.getFormattedBalance(stake, gameBigBlind, isTourney, true)

    playerInfoModalRef.current.setPlayerInfoData({
      userId,
      username,
      level,
      location,
      device,
      avatarId,
      isOpponent,
      isAnonymous,
      stake: _stake,
      stakeInBB
    })
    currentUserId.current = userId
    notesInputModalRef.current.setUserName(username)
  }

  const show = async (seatId: number, gameState) => {
    currentUserSeatId.current = seatId
    currGameState.current = gameState
    const { userSeatId, userSeats, isTourney, gameId, gameAnonymous } = currGameState.current.state || { userSeatId: -1, userSeats: [] }
    const statsData = {
      careerStats: {},
      tourneyStats: isTourney ? {} : null // Here null mean tab will not be visible in cash game modal
    }
    playerInfoModalRef.current.setStatisticsData(statsData)
    const userInfo = userSeats.find(user => user.seatId === seatId)
    const { userId } = userInfo

    if (emojiClickCounter.current !== store.PokerTables.emojiUsed.counter) { // Sorting out most frequent emojis to show in front in modal
      emojiClickCounter.current = store.PokerTables.emojiUsed.counter
      setEmojiData([...Preset.lottie].sort((a, b) => store.PokerTables.emojiUsed[`emojiId-${b.id}`] - store.PokerTables.emojiUsed[`emojiId-${a.id}`]))
    }

    setData(userInfo, seatId !== userSeatId, gameAnonymous)
    const gameType = isTourney ? 'tournament' : 'cash'
    colorRefs[activeColorIndex.current] && colorRefs[activeColorIndex.current].setNativeProps({ opacity: 1 })
    showPlayerInfo()
    getPlayerNote()
    const myCareerStats = await store.MyCareerStore.getMyCareerStats(screenId, gameType, [userId], [gameId], true) // last boolean parameter is for noToaster (snackbar/dialog)
    statsData['careerStats'] = myCareerStats?.[gameType]?.[userId]?.[gameId] || {}
    playerInfoModalRef.current.setStatisticsData(statsData)
    if (isTourney) {
      statsData['tourneyStats'] = await store.WinnersStore.fetchUserDetails(screenId, userId, true)
      playerInfoModalRef.current.setStatisticsData(statsData)
    }
  }

  const onInfoIconPress = useRef(field => {
    field = field.toUpperCase()
    const { header = '', description = '' } = modalContentKeys[field] || {}
    if (header && description) {
      if (!commonModal?.current) {
        Sentry.log(`Screen: poker-modal-player-details, method: onInfoIconPress, ref: commonModal, refValue: ${commonModal}`)
      }
      commonModal.current && commonModal.current.show({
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
        emojiHandler={emojiHandler}
        emojiData={emojiData}
        playerNoteTextRef={playerNoteTextRef}
        colorRefs={colorRefs}
        lottiesRef={lottiesRef}
        onInfoIconPress={onInfoIconPress}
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
