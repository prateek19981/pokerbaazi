import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { DefaultCareerData, UserCareerStatsData, useStores } from '@models'
import { translate } from '@translate'
import { convertNumberToCommasKLC, getGameListType, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { ModalType, SwipeModal } from '@components'
import {
  BadBeatSummaryData,
  GameStatsFiltersDataInterface,
  InfoIconCustomData,
  InfoModalContentKeys,
  InitialBadBeatSummaryData,
  InitialNoteData,
  InitialOFPStatsData,
  InitialPlayerInfoData,
  InitialStatsData,
  NoteColorTags,
  NoteData,
  PlayerInfoData,
  PokerModalUserInfoProps,
  PokerModalUserInfoRef,
  RunMeterFiltersDataInterface,
} from './poker-modal-user-info.props'
import { styles } from './poker-modal-user-info.styles'
import { PokerModalUserInfoUtils } from './poker-modal-user-info.utils'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { GAME_TYPE, GameVariants } from '@constants'
import { PLAYER_STATS_TAB_ITEMS, PlayerStatsRef } from './components/player-stats/player-stats'
import { ShotsGameStatsInterface, ShotsOFPGameStatsInterface } from '@services'
import { parseBool } from '@baazi-games/js-common-utils'

let UserInfo = null
let PlayerStats = null
let ThrowingObjects = null
let Emojis = null
let PlayerNotes = null
let PlayerNotesEdit = null

export const PokerModalUserInfo = forwardRef((props: PokerModalUserInfoProps, ref: ForwardedRef<PokerModalUserInfoRef>) => {

  const { componentsRef } = props

  const store = useStores()
  const navigation = useNavigation()

  const ofcStatsEnabled: boolean = useMemo(() => parseBool(store.AppStaticConfigStore.ofcGameConfig?.statsEnabled), [])

  const runMeterFilterData: RunMeterFiltersDataInterface = useMemo(() => {
    return {
      filters: store.AppStaticConfigStore.badBeatCounterConfig?.runMeterFilters || [],
      gameHandsForRunScore: store.AppStaticConfigStore.badBeatCounterConfig?.runMeterFilters[0]?.value || 10
    }
  }, [])

  const gameStatsFilterData: GameStatsFiltersDataInterface = useMemo(() => {
    return {
      filters: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsFilters || [],
      period: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsFilters[0]?.value || 7
    }
  }, [])

  const userInfoModalRef = useRef(null)
  const playerStatsRef = useRef<PlayerStatsRef>(null)
  const notesConfig = store.AppStaticConfigStore.gameTableConfig?.notesConfig?.notesAPIenabled

  const currentTable = useRef(null)
  const [playerInfoModalData, setPlayerInfoModalData] = useState<PlayerInfoData>(InitialPlayerInfoData)
  const playerInfoModalDataRef = useRef<PlayerInfoData>(null)
  const [noteData, setNoteData] = useState<NoteData>(InitialNoteData)
  const noteDataRef = useRef<NoteData>(null)
  const [careerData, setCareerData] = useState<UserCareerStatsData>(DefaultCareerData)
  const [statsData, setStatsData] = useState<ShotsGameStatsInterface>(InitialStatsData)
  const [ofpStatsData, setOFPStatsData] = useState<ShotsOFPGameStatsInterface>(InitialOFPStatsData)
  const [badBeatSummaryData, setBadBeatSummaryData] = useState<BadBeatSummaryData>(InitialBadBeatSummaryData)
  const [editMode, setEditMode] = useState<boolean>(false)
  const [isAnimShown, setIsAnimShown] = useState<boolean>(false)

  const getPlayerNote = useRef(async (notesAPIenabled: boolean, gameType: GAME_TYPE) => {
    if (playerInfoModalDataRef.current?.isOpponent && !playerInfoModalDataRef.current?.gameAnonymous && !playerInfoModalDataRef.current?.isOFC) {
      if (!notesAPIenabled) {
        const userNotes = PokerModalUserInfoUtils.getNotes(currentTable.current, playerInfoModalDataRef.current?.username, playerInfoModalDataRef.current?.userId)
        setNoteData(userNotes)
        noteDataRef.current = userNotes
      } else {
        const userId = playerInfoModalDataRef.current?.userId
        const userNotes = await PokerModalUserInfoUtils.getPlayerNotes([userId], store.PokerTables, gameType)
        if (userNotes[userId]) {
          setNoteData(userNotes[userId])
          noteDataRef.current = userNotes[userId]
        }
      }
    }
  }).current

  const getGameStats = useRef(async (period = gameStatsFilterData.period) => {
    if ((!playerInfoModalDataRef.current?.isOpponent || !playerInfoModalDataRef.current?.gameAnonymous)) {
      const userId = playerInfoModalDataRef.current?.userId || store?.AuthStore?.userId
      if (playerInfoModalDataRef.current?.isOFC) {
        const userOFPStatsData = await PokerModalUserInfoUtils.getShotsOFPGameStats([userId], [playerInfoModalDataRef.current?.fantasyGroupId], period)
        setOFPStatsData(userOFPStatsData)
      } else {
        const userStatsData = await PokerModalUserInfoUtils.getShotsGameStats([userId], [playerInfoModalDataRef.current?.gameId], playerInfoModalDataRef.current?.isTourney, playerInfoModalDataRef.current?.isZoom, playerInfoModalDataRef.current?.isAllInFold, period)
        setStatsData(userStatsData)
      }
    }
  }).current

  const getCareerStats = useRef(async () => {
    if ((!playerInfoModalDataRef.current?.isOpponent || !playerInfoModalDataRef.current?.gameAnonymous) && playerInfoModalDataRef.current?.isTourney && !playerInfoModalDataRef.current?.isOFC) {
      const userId = playerInfoModalDataRef.current?.userId || store?.AuthStore?.userId
      const careerStatsData = await PokerModalUserInfoUtils.getCareerStats([userId], store.MyCareerStore)
      setCareerData(careerStatsData)
    }
  }).current

  const getGameBBCData = useRef(async (gameHandsForRunScore = runMeterFilterData.gameHandsForRunScore) => {
    if ((!playerInfoModalDataRef.current?.isOpponent || !playerInfoModalDataRef.current?.gameAnonymous) && !playerInfoModalDataRef.current?.isOFC) {
      const userId = playerInfoModalDataRef.current?.userId || store?.AuthStore?.userId
      const badBeatSummary = await PokerModalUserInfoUtils.getBadBeatSummary([userId], store.BadBeatCounterStore, gameHandsForRunScore)
      setBadBeatSummaryData(badBeatSummary)
      setPlayerInfoModalData({ ...playerInfoModalDataRef.current, runMeterValue: badBeatSummary.runMeterValue })
    }
  }).current

  const onModalHide = useRef(() => {
    setPlayerInfoModalData(InitialPlayerInfoData)
    setNoteData(InitialNoteData)
    setCareerData(DefaultCareerData)
    setBadBeatSummaryData(InitialBadBeatSummaryData)
    setStatsData(InitialStatsData)
    setOFPStatsData(InitialOFPStatsData)
    setEditMode(false)
    setIsAnimShown(false)
    noteDataRef.current = null
    currentTable.current = null
    playerInfoModalDataRef.current = null
  }).current

  const hide = useRef(() => {
    userInfoModalRef.current?.hide()
  }).current

  const show = useRef((seatId: number, table, lbRank = 0) => {
    currentTable.current = table
    const gameState = table?.c?.gameState
    const { userSeatId, isTourney, gameId, gameBigBlind, userSeats, userSeated, gameAnonymous, isZoomGame, isAllInFold } = gameState
    const userInfo = userSeats?.find(user => user.seatId === seatId)
    const { userId, username, avatarId, activeAvatar, avatarExternalImage, location, isKycComplete = 0, device, stake } = userInfo || {}
    const isOpponent = userSeatId !== seatId

    const stakeInKLC = convertNumberToCommasKLC(stake, false, true, false)
    const stakeInBB = PokerGameUtils.getFormattedGameBalance(stake, gameBigBlind, true)

    const fantasyGroupId = table?.isOFC ? table?.fantasyGroupId : 0

    const data: PlayerInfoData = {
      isVisible: true,
      seatId,
      isOpponent,
      device: device || 'Mobile',
      location,
      isKycComplete,
      stake: stakeInKLC,
      stakeInBB,
      username,
      userId,
      avatarId,
      activeAvatar,
      avatarExternalImage,
      gameAnonymous,
      isAllInFold,
      isOFC: table?.isOFC,
      isTourney,
      newGameEngine: table?.newGameEngine,
      userSeated,
      gameId,
      fantasyGroupId,
      isZoom: isZoomGame,
      runMeterValue: -1,
      lbRank,
    }
    setPlayerInfoModalData(data)
    playerInfoModalDataRef.current = data
    const gameType = isTourney ? GAME_TYPE.TOURNAMENT : isZoomGame ? GAME_TYPE.ZOOM_GAME : isAllInFold ? GAME_TYPE.All_IN_OR_FOLD : GAME_TYPE.RING_GAME
    const notesAPIenabled = gameType ? notesConfig[gameType] : notesConfig[GAME_TYPE.TOURNAMENT]
    getPlayerNote(notesAPIenabled, gameType)

    getGameStats()
    getCareerStats()
    getGameBBCData()

  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onEditAvatar = useRef(() => {
    hide()
    navigation.navigate('HomeNavigator', { screen: 'DrawerUpdateUserAvatar', params: { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } } })
  }).current

  const onPressShotsLogo = useRef(() => {
    hide()
    navigation.navigate('LobbyNavigator', { screen: 'PokerShots' })

    const gameState = currentTable.current?.c?.gameState
    trackEventCleverTap(TRACK_EVENTS.TABLE_POKERSHOTS_CLICKED, store.AuthStore, {
      screen_name: 'game_table',
      listType: getGameListType(gameState),
      gameType: GameVariants[gameState?.gameId]
    })
  }).current

  const onInfoIconPress = useRef((field, isCustomText = false, customData: InfoIconCustomData = null) => {
    if (isCustomText && customData && customData.message) {
      componentsRef.commonModal?.current?.show({
        message: customData.message,
        header: customData.header || ""
      })
    } else {
      field = field.toUpperCase()
      const { header = '', description = '' } = InfoModalContentKeys[field] || {}
      if (header && description) {
        componentsRef.commonModal?.current?.show({
          message: translate(description).replaceAll('**', ''),
          header: translate(header)
        })
      }
    }
  }).current

  const updatePlayerNotes = useRef(async (note: string, color: string): Promise<boolean> => {
    const playerInfoModalCurrentData = playerInfoModalDataRef.current
    const noteCurrentData = noteDataRef.current
    const table = currentTable.current
    const gameState = table?.c?.gameState
    const notesAPIenabled = gameState.gameType ? notesConfig[gameState.gameType] : notesConfig[GAME_TYPE.TOURNAMENT]
    if (!notesAPIenabled) {
      return await PokerModalUserInfoUtils.saveNotes(currentTable.current, playerInfoModalCurrentData?.seatId, playerInfoModalCurrentData?.newGameEngine, noteCurrentData?.note, noteCurrentData?.activeColorIndex, note, color, store.ToasterStore, playerInfoModalCurrentData?.username, playerInfoModalCurrentData?.userId, store.PokerTables)
    } else {
      return await PokerModalUserInfoUtils.savePlayerNotes(noteCurrentData?.note, noteCurrentData?.activeColorIndex, note, color, store.ToasterStore, playerInfoModalCurrentData?.userId, store.PokerTables)
    }
  }).current

  const onColorTagPress = useRef(async (index) => {
    const table = currentTable.current
    const gameState = table?.c?.gameState
    const noteCurrentData = noteDataRef.current

    if (index !== noteCurrentData?.activeColorIndex) {
      if (index >= 0) {
        noteDataRef.current = { ...noteCurrentData, activeColorIndex: index }
        setNoteData({ ...noteCurrentData, activeColorIndex: index })
      }
      const updatedNoteCurrentData = noteDataRef.current
      const color = updatedNoteCurrentData?.activeColorIndex ? NoteColorTags[index] : ''
      const isSuccess = await updatePlayerNotes(null, color)
      trackCustomEventFirebase(TRACK_EVENTS.COLOR_TAGGED, store.AuthStore, {
        color_code: color,
        clicked_item_text: color ? 'select' : 'unselect',
        table_id: store.PokerTables.activeTable?.roomId,
        listType: getGameListType(gameState),
        gameType: GameVariants[gameState?.gameId],
        isSuccess,
      })
    }
  }).current

  const editPlayerNotes = useRef(() => {
    setEditMode(true)
  }).current

  const onThrowingObjectPress = useRef((objectId: number) => {
    const playerInfoModalCurrentData = playerInfoModalDataRef.current
    const table = currentTable.current
    const gameState = table?.c?.gameState

    trackCustomEventFirebase(TRACK_EVENTS.GAME_THROWABLE_CLICKED, store.AuthStore, {
      emojiId: objectId,
      oppponentUserId: playerInfoModalCurrentData?.userId
    })
    store.PokerTables.setThrowableFrequency(objectId)
    hide()
    const userSeatId = gameState.userSeatId
    store.PokerTables.activeTable.c.throwObject(userSeatId, playerInfoModalCurrentData?.seatId, objectId)
  }).current

  const onEmojiPress = useRef((emojiId: number) => {
    const table = currentTable.current
    trackCustomEventFirebase(TRACK_EVENTS.GAME_EMOJI_CLICKED, store.AuthStore, { emojiId },)
    store.PokerTables.setEmojiFrequency(emojiId)
    hide()
    table.c.sendEmoji(emojiId)
  }).current

  const onSavePress = useCallback(async (newNote: string) => {
    const currentNoteData = noteDataRef.current
    setEditMode(false)
    if (newNote !== currentNoteData?.note) {
      noteDataRef.current = { ...currentNoteData, note: newNote }
      setNoteData({ ...currentNoteData, note: newNote })
      const table = currentTable.current
      const gameState = table?.c?.gameState
      const isSuccess = await updatePlayerNotes(newNote, null)
      trackCustomEventFirebase(TRACK_EVENTS.NOTES_ADDED, store.AuthStore, {
        note: newNote,
        clicked_item_text: 'SAVE',
        table_id: table?.roomId,
        listType: getGameListType(gameState),
        gameType: GameVariants[gameState?.gameId],
        isSuccess
      })
    }
  }, [])

  const onCancelPress = useRef(() => {
    setEditMode(false)
  }).current

  const onRunMeterPress = useRef(() => {
    playerStatsRef.current?.setSelectedTab(PLAYER_STATS_TAB_ITEMS.BBC)
  }).current

  const UserInfoComponent = useMemo(() => {
    if (UserInfo === null) {
      UserInfo = require('./components/user-info/user-info').UserInfo
    }
    return (
      <UserInfo
        onEditAvatar={onEditAvatar}
        onRunMeterPress={onRunMeterPress}
        playerInfoModalData={playerInfoModalData}
      />
    )
  }, [playerInfoModalData])

  const PlayerStatsComponent = useMemo(() => {
    if (playerInfoModalData.isOFC && !ofcStatsEnabled) return null

    if (playerInfoModalData.isOpponent && playerInfoModalData.gameAnonymous) {
      return null
    } else {
      if (PlayerStats === null) {
        PlayerStats = require('./components/player-stats/player-stats').PlayerStats
      }
      return (
        <PlayerStats
          ref={playerStatsRef}
          isAllInFold={playerInfoModalData.isAllInFold}
          isTourney={playerInfoModalData.isTourney}
          isOFC={playerInfoModalData.isOFC}
          onInfoIconPress={onInfoIconPress}
          onPressShotsLogo={onPressShotsLogo}
          getGameBBCData={getGameBBCData}
          getGameStats={getGameStats}
          runMeterFilters={runMeterFilterData.filters}
          gameStatsFilters={gameStatsFilterData.filters}
          careerData={careerData}
          statsData={statsData}
          ofpStatsData={ofpStatsData}
          badBeatSummaryData={badBeatSummaryData}
          setIsAnimShown={setIsAnimShown}
          isAnimShown={isAnimShown}
        />
      )
    }
  }, [playerInfoModalData, careerData, statsData, ofpStatsData, badBeatSummaryData, isAnimShown])

  const PlayerNotesComponent = useMemo(() => {
    if (playerInfoModalData.isOFC) return null

    if (playerInfoModalData.isOpponent && !playerInfoModalData.gameAnonymous) {
      if (PlayerNotes === null) {
        PlayerNotes = require('./components/player-notes/player-notes').PlayerNotes
      }
      return (
        <PlayerNotes
          noteData={noteData}
          editPlayerNotes={editPlayerNotes}
          onColorTagPress={onColorTagPress}
        />
      )
    }
    return null
  }, [noteData, playerInfoModalData])

  const ThrowingObjectsComponent = useMemo(() => {
    if (playerInfoModalData.isOpponent && playerInfoModalData.userSeated) {
      if (ThrowingObjects === null) {
        ThrowingObjects = require('./components/throwing-objects/throwing-objects').ThrowingObjects
      }
      return (
        <ThrowingObjects onThrowingObjectPress={onThrowingObjectPress} />
      )
    }
    return null
  }, [playerInfoModalData])

  const EmojisComponent = useMemo(() => {
    if (!playerInfoModalData.isOpponent) {
      if (Emojis === null) {
        Emojis = require('./components/emojis/emojis').Emojis
      }
      return <Emojis onEmojiPress={onEmojiPress} />
    }
    return null
  }, [playerInfoModalData])

  const PlayerNotesEditComponent = useMemo(() => {
    if (playerInfoModalData.isOFC) return null

    if (editMode) {
      if (PlayerNotesEdit === null) {
        PlayerNotesEdit = require('./components/player-notes-edit/player-notes-edit').PlayerNotesEdit
      }
      return <PlayerNotesEdit noteData={noteData} username={playerInfoModalData.username} onCancelPress={onCancelPress} onSavePress={onSavePress} />
    }
    return null
  }, [editMode, playerInfoModalData, noteData])

  if (!playerInfoModalData.isVisible) {
    return null
  }

  return (
    <>
      <SwipeModal
        isVisible={true}
        tag={'PokerModalUserInfo'}
        ref={userInfoModalRef}
        onBackdropPress={hide}
        showHeader={false}
        modalType={ModalType.NON_ANIMATED}
        onModalHide={onModalHide}
        modalStyle={styles.ModalStyle}
      >
        <View style={[styles.Container, editMode && styles.ContainerHidden]}>
          {UserInfoComponent}
          {PlayerStatsComponent}
          {PlayerNotesComponent}
          {ThrowingObjectsComponent}
          {EmojisComponent}
        </View>
      </SwipeModal>
      {PlayerNotesEditComponent}
    </>
  )
})
