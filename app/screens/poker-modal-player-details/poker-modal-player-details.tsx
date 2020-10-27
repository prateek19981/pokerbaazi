import React, { FunctionComponent as Component, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import * as Progress from 'react-native-progress'
import { CardView, IconAvatar, LottieView, SwipeModal } from '@components'
import { styles } from './poker-modal-player-details.styles'
import Preset from './poker-modal-player-details.presets'
import { colors } from '@theme'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { NotesInput } from './poker-modal-player-notes'
import { PlayerInfo } from './poker-modal-player-info'

const colorLiterals = [
  colors.palette.yellowE3,
  colors.palette.orange23,
  colors.palette.red45,
  colors.palette.pink87,
  colors.palette.blueBF,
  colors.palette.turquoiseBF,
]

export const PokerModalPlayerDetails: Component = observer(() => {
  const store = useStores()
  const table = store.PokerTables.getActiveTable()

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

  const { playerInfo, isOpponent, isVisible } = store.PokerModals.showOpponentModal
  const { userName, level, avatarId } = playerInfo

  const setPlayerNote = useRef(note => {
    playerNote.current = note || ''
    playerNoteRef.current && playerNoteRef.current.setNativeProps({ text: playerNote.current })
    playerNoteTextRef.current && playerNoteTextRef.current.setNativeProps({ text: playerNote.current })
  }).current

  const setColorActive = useRef(index => {
    colorRefs[index] && colorRefs[index].setNativeProps({ opacity: 1 })
    colorRefs[activeColorIndex.current] && colorRefs[activeColorIndex.current].setNativeProps({ opacity: 0 })
    activeColorIndex.current = index
    const color = colorLiterals[activeColorIndex.current] || colors.palette.whiteFF
    playerNoteRef.current && playerNoteRef.current.setNativeProps({ style: { color } })
    playerNoteTextRef.current && playerNoteTextRef.current.setNativeProps({ style: { color } })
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
      // Preset.lottie.forEach((lottie, index) => lottiesRef[index].play())
    }
  }).current

  const hideModal = useRef(() => {
    editNotesEnabled.current = true
    playerInfoModalRef.current && playerInfoModalRef.current.hide()
    notesInputModalRef.current && notesInputModalRef.current.hide()
    store.PokerModals.setHideOpponentModal({ isVisible: false })
  }).current

  const savePlayerNotes = useCallback(() => {
    table &&
      table.updatePlayerNotes(
        currentUserName.current,
        playerNote.current,
        'add',
        colorLiterals[activeColorIndex.current],
        'ADD_PLAYER',
      )
    initialPlayerNote.current = playerNote.current
    showPlayerInfo()
  }, [table])

  const getPlayerNote = useCallback(() => {
    const playerNotes = table && table.playerNotes
    if (playerNotes) {
      const player = store.PokerModals.showOpponentModal.playerInfo
      if (player) {
        const playerNote = playerNotes[player.userName]
        const { message, color } = playerNote || {}
        initialPlayerNote.current = message || ''
        setPlayerNote(message)
        setColorActive(colorLiterals.findIndex(cl => color === cl))
      } else {
        setPlayerNote('')
      }
    }
  }, [table])

  const smileyHandler = useCallback(
    (smileyId, index) => {
      hideModal()
      const table = store.PokerTables.getActiveTable() // FIXME: Fix this, do not take table again.
      table.sendSmiley(smileyId)
    },
    [table],
  )

  useEffect(() => {
    if (isVisible) {
      colorRefs.forEach(color => color.setNativeProps({ opacity: 0 }))
      colorRefs[0] && colorRefs[0].setNativeProps({ opacity: 1 })
      showPlayerInfo()
      getPlayerNote()
    } else {
      editNotesEnabled.current = true
    }
  }, [isVisible])

  useEffect(() => {
    currentUserName.current = userName
    playerInfoModalRef.current.setUserName(userName)
    notesInputModalRef.current.setUserName(userName)
  }, [userName])

  useEffect(() => {
    playerInfoModalRef.current.setIsOpponent(isOpponent)
  }, [isOpponent])
  useEffect(() => {
    playerInfoModalRef.current.setUserLevel(level)
  }, [level])
  useEffect(() => {
    playerInfoModalRef.current.setAvatarId(avatarId)
  }, [avatarId])

  return (
    <>
      <PlayerInfo
        ref={playerInfoModalRef}
        hideModal={hideModal}
        editPlayerNotes={editPlayerNotes}
        colorLiterals={colorLiterals}
        setColorActive={setColorActive}
        smileyHandler={smileyHandler}
        playerNoteTextRef={playerNoteTextRef}
        colorRefs={colorRefs}
        lottiesRef={lottiesRef}
      />

      <NotesInput
        ref={notesInputModalRef}
        showPlayerInfo={showPlayerInfo}
        setPlayerNote={setPlayerNote}
        playerNotesHandler={savePlayerNotes}
        playerNoteRef={playerNoteRef}
      />
    </>
  )
})
