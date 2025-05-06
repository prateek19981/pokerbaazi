import { CareerStatsInterface, PlayerTrophyListData } from '@baazi-games/js-api-services'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { createLazyLoadedModal, ILazyLoadedModalChildProps, ILazyLoadedModalWrapperRef, ModalType, onPressAvatarChange, onPressSkillScoreInfo, SwipeModal } from '@components'
import { GameVariants, TABLE_PLAYER_STATS_TAB_ITEMS } from '@constants'
import { DefaultCareerData, IAICMemberData, IAICMultipleMemberData, PokerTableType, useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { ShotsGameStatsInterface, ShotsOFPGameStatsInterface, UserCareerStatsData } from '@services'
import { convertNumberToCommasKLC, getGameListType, parseBool, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import React, { FC, ForwardedRef, forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Pressable, View } from 'react-native'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { ICareerSkillBoardProps } from './components/career-skill-board/career-skill-board.tsx'
import { ICareerSkillCardProps } from './components/career-skill-card/career-skill-card'
import { EmojisProps } from './components/emojis/emojis'
import { PlayerNotesEditProps } from './components/player-notes-edit/player-notes-edit'
import { PlayerNotesProps } from './components/player-notes/player-notes'
import { PlayerStatsProps, PlayerStatsRef } from './components/player-stats/player-stats'
import { ThrowingObjectsProps } from './components/throwing-objects/throwing-objects'
import { UserInfoProps } from './components/user-info/user-info'
import {
  BadBeatSummaryData,
  GameStatsFiltersDataInterface,
  InitialBadBeatSummaryData,
  InitialNoteData,
  InitialOFPStatsData,
  InitialPlayerInfoData,
  InitialStatsData,
  NoteColorTags,
  PlayerInfoData,
  PokerModalUserInfoRef,
  RunMeterFiltersDataInterface
} from './poker-modal-user-info.props'
import { styles } from './poker-modal-user-info.styles'
import { IGetPlayerNotes, IPlayerNote, PokerModalUserInfoUtils } from './poker-modal-user-info.utils'
import { PlayerTrophiesProps } from './components/player-trophies/player-trophies'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

let UserInfo: FC<UserInfoProps> | null = null
let PlayerStats: FC<PlayerStatsProps> | null = null
let ThrowingObjects: FC<ThrowingObjectsProps> | null = null
let PlayerTrophies: FC<PlayerTrophiesProps> | null = null
let Emojis: FC<EmojisProps> | null = null
let PlayerNotes: FC<PlayerNotesProps> | null = null
let PlayerNotesEdit: FC<PlayerNotesEditProps> | null = null
let CareerSkillCard: FC<ICareerSkillCardProps> | null = null
let CareerSkillBoard: FC<ICareerSkillBoardProps> | null = null

interface PokerModalUserInfoProps extends ILazyLoadedModalChildProps {
  componentsRef: SharedComponentsRef
}

const PokerModalUserInfoCom = forwardRef(({ componentsRef, onModalUnmount }:  PokerModalUserInfoProps, ref: ForwardedRef<PokerModalUserInfoRef>) => {
  const store = useStores()
  const navigation = useNavigation()

  const ofcStatsEnabled: boolean = useMemo(() => parseBool(store.AppStaticConfigStore?.ofcGameConfig?.statsEnabled), [])

  const runMeterFilterData: RunMeterFiltersDataInterface = useMemo(() => ({
    filters: store.AppStaticConfigStore?.badBeatCounterConfig?.runMeterFilters || [],
    gameHandsForRunScore: store.AppStaticConfigStore?.badBeatCounterConfig?.runMeterFilters[0]?.value || 10
  }), [])

  const gameStatsFilterData: GameStatsFiltersDataInterface = useMemo(() => ({
    filters: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsFilters || [],
    period: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsFilters[0]?.value || 7
  }), [])

  const userInfoModalRef = useRef<SwipeModalRef>(null)
  const playerStatsRef = useRef<PlayerStatsRef>(null)

  const currentTable = useRef<PokerTableType | null>(null)
  const [playerInfoModalData, setPlayerInfoModalData] = useState<PlayerInfoData>(InitialPlayerInfoData)
  const playerInfoModalDataRef = useRef<PlayerInfoData | null>(null)
  const [noteData, setNoteData] = useState<IPlayerNote>(InitialNoteData)
  const noteDataRef = useRef<IPlayerNote | null>(null)
  const [careerData, setCareerData] = useState<UserCareerStatsData>(DefaultCareerData)
  const [statsData, setStatsData] = useState<ShotsGameStatsInterface>(InitialStatsData)
  const [ofpStatsData, setOFPStatsData] = useState<ShotsOFPGameStatsInterface>(InitialOFPStatsData)
  const [badBeatSummaryData, setBadBeatSummaryData] = useState<BadBeatSummaryData>(InitialBadBeatSummaryData)
  const [aicData, setAicData] = useState<IAICMemberData | null>(null)
  const [editMode, setEditMode] = useState<number>(0)
  const [isAnimShown, setIsAnimShown] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState<TABLE_PLAYER_STATS_TAB_ITEMS>()
  const [trophyList, setTrophyList] = useState<PlayerTrophyListData[]>([])

  const { isOpponent, userSeated, isOFC, gameAnonymous, isSelfUserAICMember = false } = playerInfoModalData

  const getPlayerNote = useRef(async () => {
    if (playerInfoModalDataRef.current?.isOpponent && !playerInfoModalDataRef.current?.gameAnonymous && !playerInfoModalDataRef.current?.isOFC) {
      if (!playerInfoModalDataRef.current) return
      const userId: number = playerInfoModalDataRef.current.userId
      const userNotes: IGetPlayerNotes = await PokerModalUserInfoUtils.getPlayerNotes([userId])
      if (userNotes[userId]) {
        setNoteData(userNotes[userId])
        noteDataRef.current = userNotes[userId]
      }
    }
  }).current

  const getGameStats = useRef(async (period = gameStatsFilterData.period) => {
    if (!playerInfoModalDataRef.current?.isOpponent || !playerInfoModalDataRef.current?.gameAnonymous) {
      const userId = playerInfoModalDataRef.current?.userId || store?.AuthStore?.userId
      if (playerInfoModalDataRef.current?.isOFC) {
        const userOFPStatsData = await PokerModalUserInfoUtils.getShotsOFPGameStats(
          [userId],
          [playerInfoModalDataRef.current?.fantasyGroupId],
          period
        )
        setOFPStatsData(userOFPStatsData)
      } else {
        const userStatsData = await PokerModalUserInfoUtils.getShotsGameStats(
          [userId],
          [playerInfoModalDataRef.current?.gameId || 1],
          playerInfoModalDataRef.current?.isTourney,
          playerInfoModalDataRef.current?.isZoom,
          playerInfoModalDataRef.current?.isAllInFold,
          period
        )
        setStatsData(userStatsData)
      }
    }
  }).current

  const getPlayerTrophyList = useRef(async () => {
    const userId = playerInfoModalDataRef.current?.userId
    if (playerInfoModalDataRef.current?.isTourney && userId) {
      const trophies = await store.TrophyCabinetStore.fetchPlayerTrophyList(userId)

      if (trophies?.length) {
        setTrophyList(trophies)
      } else {
        setTrophyList([])
      }
    }
  }).current

  const getCareerStats = useRef(async () => {
    if (
      (!playerInfoModalDataRef.current?.isOpponent || !playerInfoModalDataRef.current?.gameAnonymous) &&
      playerInfoModalDataRef.current?.isTourney &&
      !playerInfoModalDataRef.current?.isOFC
    ) {
      const userId = playerInfoModalDataRef.current?.userId || store?.AuthStore?.userId
      const careerStatsData: CareerStatsInterface = await PokerModalUserInfoUtils.getCareerStats([userId])
      setCareerData(careerStatsData?.[userId] || ({} as UserCareerStatsData))
      if (careerStatsData?.[userId]) {
        const skillScore = careerStatsData[userId].skillScore ?? -1
        const skillScoreRankDiff = careerStatsData[userId].skillScoreRankDiff ?? 0
        const skillScoreScoreDiff = careerStatsData[userId].skillScoreScoreDiff ?? 0
        const skillScoreRank = careerStatsData[userId].skillScoreRank ?? 0
        playerInfoModalDataRef.current = { ...playerInfoModalDataRef.current, skillScore, skillScoreRankDiff, skillScoreScoreDiff, skillScoreRank }
        setPlayerInfoModalData(playerInfoModalDataRef.current)
      }
    }
  }).current

  const getGameBBCData = useRef(async (gameHandsForRunScore = runMeterFilterData.gameHandsForRunScore) => {
    if (
      (!playerInfoModalDataRef.current?.isOpponent || !playerInfoModalDataRef.current?.gameAnonymous) &&
      !playerInfoModalDataRef.current?.isOFC
    ) {
      const userId = playerInfoModalDataRef.current?.userId || store?.AuthStore?.userId
      const badBeatSummary = await PokerModalUserInfoUtils.getBadBeatSummary([userId], gameHandsForRunScore)
      setBadBeatSummaryData(badBeatSummary)
      if (badBeatSummary) {
        const runMeterValue = badBeatSummary.runMeterValue
        if (playerInfoModalDataRef.current) {
          playerInfoModalDataRef.current = { ...playerInfoModalDataRef.current, runMeterValue }
          setPlayerInfoModalData(playerInfoModalDataRef.current)
        }
      }
    }
  }).current

  const getAICData = useRef(async () => {
    let userId = playerInfoModalDataRef.current?.userId

    // [Manish] fetch self-player userId when table is anonymous and userId is 0
    const { gameAnonymous, userSeatId } = currentTable.current?.c?.gameState || {}
    if (gameAnonymous && userSeatId === playerInfoModalDataRef.current?.seatId) {
      userId = store.AuthStore?.userId
    }

    if (userId) {
      const allInClubData: IAICMultipleMemberData | undefined = await store.AICStore.fetchUserAICData([userId], playerInfoModalDataRef.current?.isTourney)
      if (allInClubData && allInClubData[userId]) {
        setAicData(allInClubData[userId])
      }
    }
  }).current

  const onModalHide = useRef(() => {
    setPlayerInfoModalData(InitialPlayerInfoData)
    setNoteData(InitialNoteData)
    setCareerData(DefaultCareerData)
    setBadBeatSummaryData(InitialBadBeatSummaryData)
    setStatsData(InitialStatsData)
    setOFPStatsData(InitialOFPStatsData)
    setEditMode(0)
    setIsAnimShown(false)
    setAicData(null)
    noteDataRef.current = null
    currentTable.current = null
    playerInfoModalDataRef.current = null
    setTrophyList([])
    onModalUnmount()
  }).current

  const hide = useRef(() => {
    userInfoModalRef.current?.hide()
  }).current

  const show = useRef((seatId: number, table, lbRank = 0) => {
    currentTable.current = table
    const gameState = table?.c?.gameState
    const { userSeatId, isTourney, gameId, gameBigBlind, userSeats, userSeated, gameAnonymous, isZoomGame, isAllInFold } = gameState
    const userInfo = userSeats?.find((user: { seatId: number }) => user.seatId === seatId)
    const { userId, username, avatarId, activeAvatar, avatarExternalImage, location, isKycComplete = 0, device, stake } = userInfo || {}

    const stakeInKLC = convertNumberToCommasKLC(stake, false, true, false)
    const stakeInBB = PokerGameUtils.getFormattedGameBalance(stake, gameBigBlind, true)

    const fantasyGroupId = table?.isOFC ? table?.fantasyGroupId : 0

    const data: PlayerInfoData = {
      isVisible: true,
      seatId,
      isOpponent: userSeatId !== seatId,
      userSeated,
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
      gameId,
      fantasyGroupId,
      isZoom: isZoomGame,
      runMeterValue: -1,
      lbRank,
      skillScore: -1,
      skillScoreRankDiff: 0,
      skillScoreScoreDiff: 0,
      skillScoreRank: 0,
      isSelfUserAICMember: store.AICStore.aicMemberData?.aicActiveMember ?? false
    }
    setPlayerInfoModalData(data)
    playerInfoModalDataRef.current = data

    getPlayerNote()
    getGameStats()
    getCareerStats()
    getPlayerTrophyList()
    getGameBBCData()
    getAICData()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onEditAvatar = useRef(() => {
    hide()
    onPressAvatarChange(undefined, true)
  }).current

  const onPressShotsLogo = useRef(() => {
    hide()
    navigation.navigate('PokerShots')

    const gameState = currentTable.current?.c?.gameState
    if (gameState) {
      trackEventCleverTap(TRACK_EVENTS.TABLE_POKERSHOTS_CLICKED, store.AuthStore, {
        screen_name: 'game_table',
        listType: getGameListType(gameState),
        gameType: GameVariants[gameState?.gameId]
      })
    }
  }).current

  const updatePlayerNotes = useRef(async (note: string | null, color: string | null): Promise<boolean> => {
    const playerInfoModalCurrentData: PlayerInfoData | null = playerInfoModalDataRef.current
    const noteCurrentData: IPlayerNote | null = noteDataRef.current
    return await PokerModalUserInfoUtils.savePlayerNotes(noteCurrentData?.note, noteCurrentData?.activeColorIndex, note, color, playerInfoModalCurrentData?.userId)
  }).current

  const onColorTagPress = useRef(async (index: number) => {
    const table = currentTable.current
    const gameState = table?.c?.gameState
    const noteCurrentData = noteDataRef.current

    if (index !== noteCurrentData?.activeColorIndex) {
      if (index >= 0) {
        noteDataRef.current = { ...(noteCurrentData || {}), activeColorIndex: index }
        setNoteData({ ...(noteCurrentData || {}), activeColorIndex: index })
      }
      const updatedNoteCurrentData = noteDataRef.current
      const color = updatedNoteCurrentData?.activeColorIndex ? NoteColorTags[index] : ''
      const isSuccess = await updatePlayerNotes(null, color)
      if (gameState) {
        trackCustomEventFirebase(TRACK_EVENTS.COLOR_TAGGED, store.AuthStore.userTypeInfo, {
          color_code: color,
          clicked_item_text: color ? 'select' : 'unselect',
          table_id: table?.roomId,
          listType: getGameListType(gameState),
          gameType: GameVariants[gameState?.gameId],
          isSuccess
        })
      }
    }
  }).current

  const editPlayerNotes = useRef(() => {
    setEditMode(1)
  }).current

  const onThrowingObjectPress = useRef((objectId: number) => {
    const playerInfoModalCurrentData = playerInfoModalDataRef.current
    const table = currentTable.current
    const gameState = table?.c?.gameState

    trackCustomEventFirebase(TRACK_EVENTS.GAME_THROWABLE_CLICKED, store.AuthStore.userTypeInfo, {
      emojiId: objectId,
      oppponentUserId: playerInfoModalCurrentData?.userId
    })
    store.PokerTables.setThrowableFrequency(objectId)
    hide()
    const userSeatId = gameState?.userSeatId
    currentTable?.current?.c?.throwObject(userSeatId, playerInfoModalCurrentData?.seatId, objectId)
  }).current

  const onEmojiPress = useRef((emojiId: number) => {
    const table = currentTable.current
    trackCustomEventFirebase(TRACK_EVENTS.GAME_EMOJI_CLICKED, store.AuthStore.userTypeInfo, { emojiId })
    store.PokerTables.setEmojiFrequency(emojiId)
    hide()
    table?.c.sendEmoji(emojiId)
  }).current

  const onSavePress = useCallback(async (newNote: string) => {
    const currentNoteData = noteDataRef.current
    setEditMode(0)
    if (newNote !== currentNoteData?.note) {
      noteDataRef.current = { ...(currentNoteData || {}), note: newNote }
      setNoteData({ ...(currentNoteData || {}), note: newNote })
      const table = currentTable.current
      const gameState = table?.c?.gameState
      const isSuccess = await updatePlayerNotes(newNote, null)
      if (gameState) {
        trackCustomEventFirebase(TRACK_EVENTS.NOTES_ADDED, store.AuthStore.userTypeInfo, {
          note: newNote,
          clicked_item_text: 'SAVE',
          table_id: table?.roomId,
          listType: getGameListType(gameState),
          gameType: GameVariants[gameState?.gameId],
          isSuccess
        })
      }
    }
  }, [])

  const onCancelPress = useRef(() => {
    setEditMode(0)
  }).current

  const onSkillBoardPress = useRef(() => {
    setEditMode(3)
  }).current

  const onSkillBoardCancelPress = useRef(() => {
    setEditMode(2)
  }).current

  const handleTabChange = (tab: TABLE_PLAYER_STATS_TAB_ITEMS): void => {
    setActiveTab(tab)
  }

  const onRunMeterPress = useRef(() => {
    playerStatsRef.current?.setSelectedTab(TABLE_PLAYER_STATS_TAB_ITEMS.BBC)
  }).current

  const onSkillScorePress = useRef(() => {
    playerStatsRef.current?.setSelectedTab(TABLE_PLAYER_STATS_TAB_ITEMS.CAREER_STATS)
  }).current

  const onViewSkillCard = useRef(() => {
    setEditMode(2)
  }).current

  const onSkillScoreHelperPress = useRef(() => {
    onPressSkillScoreInfo(true)
  }).current

  const UserInfoComponent = useMemo(() => {
    if (UserInfo === null) {
      UserInfo = require('./components/user-info/user-info').UserInfo
    }
    if (UserInfo) {
      return (
        <UserInfo
          aicData={aicData}
          onEditAvatar={onEditAvatar}
          onSkillScorePress={onSkillScorePress}
          onRunMeterPress={onRunMeterPress}
          playerInfoModalData={playerInfoModalData}
          table={currentTable?.current}
        />
      )
    }
    return null
  }, [playerInfoModalData, aicData])

  const PlayerStatsComponent = useMemo(() => {
    if (isOFC && !ofcStatsEnabled) return null

    if (isOpponent && gameAnonymous) {
      return null
    } else {
      if (PlayerStats === null) {
        PlayerStats = require('./components/player-stats/player-stats').PlayerStats
      }

      if (PlayerStats) {
        return (
          <PlayerStats
            ref={playerStatsRef}
            playerInfoModalData={playerInfoModalData}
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
            onViewSkillCard={onViewSkillCard}
            onTabChange={handleTabChange}
            table={currentTable?.current}
          />
        )
      }
    }
    return null
  }, [playerInfoModalData, isOpponent, isOFC, gameAnonymous, careerData, statsData, ofpStatsData, badBeatSummaryData, isAnimShown])

  const PlayerNotesComponent = useMemo(() => {
    if (playerInfoModalData.isOFC) return null

    if (isOpponent && !playerInfoModalData.gameAnonymous) {
      if (PlayerNotes === null) {
        PlayerNotes = require('./components/player-notes/player-notes').PlayerNotes
      }

      if (PlayerNotes) {
        return <PlayerNotes noteData={noteData} editPlayerNotes={editPlayerNotes} onColorTagPress={onColorTagPress} />
      }
    }
    return null
  }, [noteData, playerInfoModalData, isOpponent])

  const hasTrophyList = trophyList?.length
  const isTrophyCabinetEnabled = store.AppStaticConfigStore?.trophyCabinetConfig?.enabled

  const shouldShowPlayerTrophies =
    isTrophyCabinetEnabled && activeTab === TABLE_PLAYER_STATS_TAB_ITEMS.CAREER_STATS && hasTrophyList && playerInfoModalDataRef.current?.isTourney

  const PlayerTrophiesComponent = useMemo(() => {
    if (!shouldShowPlayerTrophies) return null
    if (PlayerTrophies === null) {
      PlayerTrophies = require('./components/player-trophies/player-trophies').PlayerTrophies
    }
    if (PlayerTrophies) {
      return <PlayerTrophies trophyList={trophyList} componentsRef={componentsRef} isOpponent={isOpponent} table={currentTable?.current} />
    }
    return null
  }, [trophyList, shouldShowPlayerTrophies, isOpponent, userSeated])

  const ThrowingObjectsComponent = useMemo(() => {
    if (isOpponent && userSeated) {
      if (ThrowingObjects === null) {
        ThrowingObjects = require('./components/throwing-objects/throwing-objects').ThrowingObjects
      }

      if (ThrowingObjects) {
        return <ThrowingObjects isSelfUserAICMember={isSelfUserAICMember} onThrowingObjectPress={onThrowingObjectPress} />
      }
    }
    return null
  }, [isOpponent, userSeated, isSelfUserAICMember])

  const EmojisComponent = useMemo(() => {
    if (isOpponent) {
      return null
    } else {
      if (Emojis === null) {
        Emojis = require('./components/emojis/emojis').Emojis
      }
      if (Emojis) {
        return <Emojis isSelfUserAICMember={isSelfUserAICMember} onEmojiPress={onEmojiPress} />
      }
    }
    return null
  }, [isOpponent, isSelfUserAICMember])

  const PlayerNotesEditComponent = useMemo(() => {
    if (playerInfoModalData.isOFC) return null

    if (editMode === 1) {
      if (PlayerNotesEdit === null) {
        PlayerNotesEdit = require('./components/player-notes-edit/player-notes-edit').PlayerNotesEdit
      }
      if (PlayerNotesEdit) {
        return (
          <PlayerNotesEdit
            noteData={noteData}
            username={playerInfoModalData.username}
            onCancelPress={onCancelPress}
            onSavePress={onSavePress}
          />
        )
      }
    }
    return null
  }, [editMode, playerInfoModalData, noteData])

  const SkillCardComponent = useMemo(() => {
    if (playerInfoModalData.isOFC || !playerInfoModalData.isTourney) return null

    if (editMode === 2) {
      if (CareerSkillCard === null) {
        CareerSkillCard = require('./components/career-skill-card/career-skill-card').CareerSkillCard
      }
      if (CareerSkillCard) {
        return <CareerSkillCard userId={playerInfoModalData.userId} onCancelPress={onCancelPress} onSkillBoardPress={onSkillBoardPress} onSkillScoreHelperPress={onSkillScoreHelperPress} />
      }
    }
    return null
  }, [editMode, playerInfoModalData])

  const SkillBoardComponent = useMemo(() => {
    if (playerInfoModalData.isOFC || !playerInfoModalData.isTourney) return null

    if (editMode === 3) {
      if (CareerSkillBoard === null) {
        CareerSkillBoard = require('./components/career-skill-board/career-skill-board').CareerSkillBoard
      }
      if (CareerSkillBoard) {
        return <CareerSkillBoard onCancelPress={onSkillBoardCancelPress} />
      }
    }
    return null
  }, [editMode])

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
        modalStyle={[styles.ModalStyle]}
      >
        {UserInfoComponent}
        <View style={[styles.Container, editMode ? styles.ContainerHidden : {}]}>
          {PlayerStatsComponent}
          <View style={styles.SubContainer}>
            {shouldShowPlayerTrophies
              ? (
                <>
                  {PlayerTrophiesComponent}
                </>
              )
              : (
                <>
                  {PlayerNotesComponent}
                  {EmojisComponent}
                </>
              )}
            {ThrowingObjectsComponent}
            <Pressable onPress={hide} style={styles.Flex_1} />
          </View>
        </View>
      </SwipeModal>
      {PlayerNotesEditComponent}
      {SkillCardComponent}
      {SkillBoardComponent}
    </>
  )
})

export const PokerModalUserInfo = createLazyLoadedModal<PokerModalUserInfoProps, ILazyLoadedModalWrapperRef>(PokerModalUserInfoCom, true)

PokerModalUserInfo.displayName = 'PokerModalUserInfo'
