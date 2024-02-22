import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { translate } from '@translate'
import { convertNumberToCommasKLC, Device, getGameListType, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { ModalType, SwipeModal } from '@components'
import {
  BadBeatSummaryData,
  CareerData,
  InfoIconCustomData,
  InfoModalContentKeys,
  InitialBadBeatSummaryData,
  InitialCareerData,
  InitialNoteData,
  InitialPlayerInfoData,
  InitialStatsData,
  NoteColorTags,
  NoteData,
  PlayerInfoData,
  PokerModalUserInfoProps,
  PokerModalUserInfoRef,
  RunMeterFiltersDataInterface,
  StatsData,
} from './poker-modal-user-info.props'
import { styles } from './poker-modal-user-info.styles'
import {
  Emojis,
  PLAYER_STATS_TAB_ITEMS,
  PlayerNotes,
  PlayerNotesEdit,
  PlayerStats,
  PlayerStatsRef,
  ThrowingObjects,
  UserInfo,
} from './components'
import { PokerModalUserInfoUtils } from './poker-modal-user-info.utils'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { AppLanguage } from '../../../../models/app-state'
import { GameVariants } from '@constants'

export const PokerModalUserInfo = forwardRef((props: PokerModalUserInfoProps, ref: ForwardedRef<PokerModalUserInfoRef>) => {

  const { componentsRef } = props

  const store = useStores()
  const navigation = useNavigation()

  const runMeterFilterData: RunMeterFiltersDataInterface = useMemo(() => {
    return {
      filters: store.AppStaticConfigStore.badBeatCounterConfig?.runMeterFilters || [],
      gameHandsForRunScore: store.AppStaticConfigStore.badBeatCounterConfig?.runMeterFilters[0]?.value || 10
    }
  }, [])

  const userInfoModalRef = useRef(null)
  const playerStatsRef = useRef<PlayerStatsRef>(null)

  const currentTable = useRef(null)
  const [playerInfoModalData, setPlayerInfoModalData] = useState<PlayerInfoData>(InitialPlayerInfoData)
  const playerInfoModalDataRef = useRef<PlayerInfoData>(null)
  const [noteData, setNoteData] = useState<NoteData>(InitialNoteData)
  const noteDataRef = useRef<NoteData>(null)
  const [careerData, setCareerData] = useState<CareerData>(InitialCareerData)
  const [statsData, setStatsData] = useState<StatsData>(InitialStatsData)
  const [badBeatSummaryData, setBadBeatSummaryData] = useState<BadBeatSummaryData>(InitialBadBeatSummaryData)
  const [editMode, setEditMode] = useState<boolean>(false)
  const [isAnimShown, setIsAnimShown] = useState<boolean>(false)

  const getPlayerNote = useRef(() => {
    if (playerInfoModalDataRef.current?.isOpponent && !playerInfoModalDataRef.current?.gameAnonymous) {
      const userNotes = PokerModalUserInfoUtils.getNotes(currentTable.current, playerInfoModalDataRef.current?.username, playerInfoModalDataRef.current?.userId)
      setNoteData(userNotes)
      noteDataRef.current = userNotes
    }
  }).current

  const getGameStats = useRef(async () => {
    if (!playerInfoModalDataRef.current.isOpponent || !playerInfoModalDataRef.current.gameAnonymous) {
      const userId = playerInfoModalDataRef.current.userId || store?.AuthStore?.userId
      const userStatsData = await PokerModalUserInfoUtils.getGameStats([userId], [playerInfoModalDataRef.current?.gameId], playerInfoModalDataRef.current?.isTourney, playerInfoModalDataRef.current?.isZoom, playerInfoModalDataRef.current?.isAllInFold, store.MyCareerStore)
      setStatsData(userStatsData)
    }
  }).current

  const getCareerStats = useRef(async () => {
    if (!playerInfoModalDataRef.current?.isOpponent || !playerInfoModalDataRef.current?.gameAnonymous) {
      const userId = playerInfoModalDataRef.current?.userId || store?.AuthStore?.userId
      const careerStatsData = await PokerModalUserInfoUtils.getCareerStats([userId], playerInfoModalDataRef.current?.isTourney, store.WinnersStore)
      setCareerData(careerStatsData)
    }
  }).current

  const getGameBBCData = useRef(async (gameHandsForRunScore = runMeterFilterData.gameHandsForRunScore) => {
    if (!playerInfoModalDataRef.current?.isOpponent || !playerInfoModalDataRef.current?.gameAnonymous) {
      const userId = playerInfoModalDataRef.current?.userId || store?.AuthStore?.userId
      const badBeatSummary = await PokerModalUserInfoUtils.getBadBeatSummary([userId], store.BadBeatCounterStore, gameHandsForRunScore)
      setBadBeatSummaryData(badBeatSummary)
      setPlayerInfoModalData({ ...playerInfoModalDataRef.current, runMeterValue: badBeatSummary.runMeterValue })
    }
  }).current

  const onModalHide = useRef(() => {
    setPlayerInfoModalData(InitialPlayerInfoData)
    setNoteData(InitialNoteData)
    setCareerData(InitialCareerData)
    setBadBeatSummaryData(InitialBadBeatSummaryData)
    setStatsData(InitialStatsData)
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
    const { userSeatId, isTourney, gameId, gameBigBlind, userSeats, userSeated, gameAnonymous } = gameState
    const userInfo = userSeats.find(user => user.seatId === seatId)
    const { userId, username, avatarId, location, isKycComplete = 0, device, stake } = userInfo || {}
    const isOpponent = userSeatId !== seatId

    const stakeInKLC = convertNumberToCommasKLC(stake, false, true, false)
    const stakeInBB = PokerGameUtils.getFormattedGameBalance(stake, gameBigBlind, true)

    const data: PlayerInfoData = {
      isVisible: true,
      seatId,
      isOpponent,
      device,
      location,
      isKycComplete,
      stake: stakeInKLC,
      stakeInBB,
      username,
      userId,
      avatarId,
      gameAnonymous,
      isAllInFold: table?.isTableAllInFold,
      isTourney,
      newGameEngine: table?.newGameEngine,
      userSeated,
      gameId,
      isZoom: table?.isZoom,
      runMeterValue: -1,
      lbRank,
    }
    setPlayerInfoModalData(data)
    playerInfoModalDataRef.current = data

    getPlayerNote()
    getGameStats()
    getCareerStats()
    getGameBBCData()

  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onEditAvatar = useRef(() => {
    hide()
    navigation.navigate('HomeNavigator', { screen: 'DrawerMyInfoModal', params: { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } } })
  }).current

  const onPressWhatAreStats = useRef(() => {
    const { uriEn, uriHi, videoWidthDeviceRatio = 0.95, videoAspectRatio = 1.25 } = store.AppStaticConfigStore.myCareerConfig
    const { appLanguage } = store.AppStateStore
    const uri = appLanguage === AppLanguage.HINDI ? uriHi : uriEn
    hide()

    const gameState = currentTable.current?.c?.gameState

    const width = Device.windowWidth * videoWidthDeviceRatio
    const height = width / videoAspectRatio

    store.AppStateStore.showFloatingVideoPlayer(true, uri, width, height)

    trackEventCleverTap(TRACK_EVENTS.UNDERSTAND_STATS_CLICKED, store.AuthStore, {
      screen_name: 'game_table',
      listType: getGameListType(gameState),
      gameType: GameVariants[gameState?.gameId]
    })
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
    return await PokerModalUserInfoUtils.saveNotes(currentTable.current, playerInfoModalCurrentData?.seatId, playerInfoModalCurrentData?.newGameEngine, noteCurrentData?.note, noteCurrentData?.activeColorIndex, note, color, store.ToasterStore, playerInfoModalCurrentData?.username, playerInfoModalCurrentData?.userId)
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

    trackCustomEventFirebase(TRACK_EVENTS.GAME_THROWABLE_CLICKED, store.AuthStore, { emojiId: objectId })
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
    noteDataRef.current = { ...currentNoteData, note: newNote }
    setNoteData({ ...currentNoteData, note: newNote })
    setEditMode(false)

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
  }, [])

  const onCancelPress = useRef(() => {
    setEditMode(false)
  }).current

  const onRunMeterPress = useRef(() => {
    playerStatsRef.current?.setSelectedTab(PLAYER_STATS_TAB_ITEMS.BBC)
  }).current

  const UserInfoComponent = useMemo(() => {
    return (
      <UserInfo
        device={playerInfoModalData.device}
        onEditAvatar={onEditAvatar}
        stake={playerInfoModalData.stake}
        isOpponent={playerInfoModalData.isOpponent}
        location={playerInfoModalData.location}
        isKycComplete={playerInfoModalData.isKycComplete}
        username={playerInfoModalData.username}
        stakeInBB={playerInfoModalData.stakeInBB}
        avatarId={playerInfoModalData.avatarId}
        runMeterValue={playerInfoModalData.runMeterValue}
        onRunMeterPress={onRunMeterPress}
        lbRank={playerInfoModalData.lbRank}
      />
    )
  }, [playerInfoModalData])

  const PlayerStatsComponent = useMemo(() => {
    if (playerInfoModalData.isOpponent && playerInfoModalData.gameAnonymous) {
      return null
    }
    return (
      <PlayerStats
        ref={playerStatsRef}
        isAllInFold={playerInfoModalData.isAllInFold}
        isTourney={playerInfoModalData.isTourney}
        onInfoIconPress={onInfoIconPress}
        onPressWhatAreStats={onPressWhatAreStats}
        onPressShotsLogo={onPressShotsLogo}
        getGameBBCData={getGameBBCData}
        runMeterFilters={runMeterFilterData.filters}
        careerData={careerData}
        statsData={statsData}
        badBeatSummaryData={badBeatSummaryData}
        setIsAnimShown={setIsAnimShown}
        isAnimShown={isAnimShown}
      />
    )
  }, [playerInfoModalData, careerData, statsData, badBeatSummaryData, isAnimShown])

  const PlayerNotesComponent = useMemo(() => {
    if (playerInfoModalData.isOpponent && !playerInfoModalData.gameAnonymous) {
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
      return (
        <ThrowingObjects onThrowingObjectPress={onThrowingObjectPress} />
      )
    }
    return null
  }, [playerInfoModalData])

  const EmojisComponent = useMemo(() => {
    if (!playerInfoModalData.isOpponent) {
      return <Emojis onEmojiPress={onEmojiPress} />
    }
    return null
  }, [playerInfoModalData])

  const PlayerNotesEditComponent = useMemo(() => {
    if (editMode) {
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
