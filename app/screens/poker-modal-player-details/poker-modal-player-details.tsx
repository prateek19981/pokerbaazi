import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { TextInput } from 'react-native'
import { colors } from '@theme'
import { useStores } from '@models'
import { NotesInput } from './poker-modal-player-notes'
import { PlayerInfo } from './poker-modal-player-info'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { translate } from '../../i18n'
import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'
import Preset from './poker-modal-player-details.presets'
import { Sentry } from '@services'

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

  const savePlayerNotes = useCallback(async () => {
    const table = store.PokerTables.activeTable
    if (table) {
      const color = activeColorIndex.current === 0 ? 0 : colorLiterals[activeColorIndex.current]
      const data = await table.c.updatePlayerNotes(
        currentUserName.current,
        playerNote.current,
        color, currentUserSeatId.current)
      if (data.success) {
        currGameState.current.setState(table.roomId, { userNotes: [...data.userNotes] })
      }
    }

    initialPlayerNote.current = playerNote.current
    showPlayerInfo()
  }, [])

  const getPlayerNote = useCallback(() => {
    const { userSeats, userNotes } = currGameState.current.state || { userSeatId: -1, userSeats: [], userNotes: [] }
    const userInfo = userSeats.find(user => user.seatId === currentUserSeatId.current)
    const { username } = userInfo

    if (userNotes && userNotes.length && username) {
      const playerNote = userNotes.find(playerNote => playerNote.username.toLowerCase() === username.toLowerCase())
      const { message = '', color = colorLiterals[0] } = playerNote || { }
      initialPlayerNote.current = message || ''
      setPlayerNote(message)
      // default color come as 0 type string
      // eslint-disable-next-line eqeqeq
      setColorActive(color == 0 ? 0 : colorLiterals.findIndex(cl => color === cl))
    } else {
      setPlayerNote('')
    }
  }, [])

  const emojiHandler = useCallback(async (emojiId) => {
    // Not able to access table.c inside for some reason, it shows table.c is undefined/null
    // table.c.sendEmoji(emojiId)
    store.PokerTables.setEmojiFrequency(emojiId)
    hide()
    await store.PokerTables.activeTable.c.sendEmoji(emojiId)

  }, [store.PokerTables.activeTable])

  const setData = (userInfo, isOpponent, isAnonymous = false) => {
    const { level, avatarId, username, location, device } = userInfo || { }

    playerInfoModalRef.current.setPlayerInfoData({
      username,
      level,
      location,
      device,
      avatarId,
      isOpponent,
      isAnonymous,
    })
    currentUserName.current = username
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
    playerInfoModalRef.current.setStasticsData(statsData)
    const userInfo = userSeats.find(user => user.seatId === seatId)
    const { userId } = userInfo

    if (emojiClickCounter.current !== store.PokerTables.emojiUsed.counter) { // Sorting out most frequest emojis to show in front in modal
      emojiClickCounter.current = store.PokerTables.emojiUsed.counter
      setEmojiData([...Preset.lottie].sort((a, b) => store.PokerTables.emojiUsed[`emojiId-${b.id}`] - store.PokerTables.emojiUsed[`emojiId-${a.id}`]))
    }

    setData(userInfo, seatId !== userSeatId, gameAnonymous)
    const gameType = isTourney ? 'tournament' : 'cash'
    colorRefs[activeColorIndex.current] && colorRefs[activeColorIndex.current].setNativeProps({ opacity: 1 })
    showPlayerInfo()
    getPlayerNote()
    const myCareerStats = await store.MyCareerStore.getMyCareerStats(screenId, gameType, [userId], [gameId], true) // last boolean parameter is for noToaster (snackbar/dialog)
    const careerStats = myCareerStats?.[gameType]?.[userId]?.[gameId] || {}
    statsData['careerStats'] = careerStats
    playerInfoModalRef.current.setStasticsData(statsData)
    if (isTourney) {
      const tourneyStats = await store.WinnersStore.fetchUserDetails(screenId, userId, true)
      statsData['tourneyStats'] = tourneyStats
      playerInfoModalRef.current.setStasticsData(statsData)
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

  const onPressColorTag = useRef(index => {
    setColorActive(index)
    savePlayerNotes().then(() => {})
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <>
      <PlayerInfo
        ref={playerInfoModalRef}
        hideModal={hide}
        editPlayerNotes={editPlayerNotes}
        colorLiterals={colorLiterals}
        onPressColorTag={onPressColorTag}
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
        playerNotesHandler={savePlayerNotes}
        playerNoteRef={playerNoteRef}
      />
      <PokerModalCommon ref={commonModal} />
    </>
  )
})
