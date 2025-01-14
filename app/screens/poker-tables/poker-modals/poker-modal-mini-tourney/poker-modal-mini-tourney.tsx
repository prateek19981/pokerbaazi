import { GameState } from '@baazi-games/connector-services'
import React, { forwardRef, JSX, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomTouchableOpacity, GenericErrorLottie, ModalType, SwipeModal, SwipeModalRef } from '@components'
import { PokerTableType, useStores } from '@models'
import { translate } from '@translate'
import { AppHaptics, delay, Device, images } from '@utils'
import { Logger } from '@services'
import { colors } from '@theme'

import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

import { TourneyHeader } from './components/tourney-header/tourney-header'
import { RankingList } from './components/ranking-list/ranking-list'
import { PrizeList } from './components/prize-list/prize-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'

import { InitialMiniTourneyData, MiniTourneyData, PokerModalMiniTourneyProps, TAB_ITEMS } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'

const Loader = (): JSX.Element => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

export interface MiniTourneyRef {
  show: () => void
  hide: () => void
}

export const PokerModalMiniTourney = memo(forwardRef((_props: PokerModalMiniTourneyProps, ref) => {

  const [miniTourneyData, setMiniTourneyData] = useState<MiniTourneyData>(InitialMiniTourneyData)
  const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.NONE)

  Logger.log(`PokerModalMiniTourney::render - miniTourneyData: ${miniTourneyData}`)

  const pokerMiniTourneyModalRef = useRef<SwipeModalRef>(null)
  const isModalOpen = useRef(false)
  const miniTourneyDataRef = useRef<MiniTourneyData | null>(null)

  const store = useStores()
  const navigation = useNavigation()

  const {
    tourneyDetails,
    playerEntriesList,
    tableList,
    prizeList,
    winnerList,
    isAddOnAvailable,
    gameLevel,
    clubbedPrizeList,
    stakeDetails
  } = miniTourneyData.gameMiniTourney || { }

  const onTabPress = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }).current

  const onPress = useRef((tab: TAB_ITEMS) => {
    setSelectedTab(tab)
    onTabPress()
  }).current

  const putData = useRef(() => {
    Logger.log(`PokerModalMiniTourney::putData - isModalOpen: ${isModalOpen.current}, miniTourneyDataRef: ${JSON.stringify(miniTourneyDataRef.current)}`)
    if (isModalOpen.current && miniTourneyDataRef.current) {
      setMiniTourneyData(miniTourneyDataRef.current)
    }
  }).current

  const getData = useRef(async () => {
    Logger.log('PokerModalMiniTourney::getData')
    const table = store.PokerTables.activeTable as PokerTableType
    Logger.log(`PokerModalMiniTourney::getData - activeTable: ${store.PokerTables.activeTable}`)
    const { tourneyId = 0, gameType = 1 } = table || {}

    Logger.log(`PokerModalMiniTourney::getData - gameType: ${gameType}, tourneyId: ${tourneyId}`)
    let gameMiniTourney: { data: ObjectType; success: boolean }
    try {
      // get data from NGE tourney lobby
      Logger.log('PokerModalMiniTourney::getData - Inside try block')
      if (table?.newGameEngine) {
        Logger.log('PokerModalMiniTourney::getData - newGameEngine: true')
        const tourneyLobby: TTourneyDetailsV2Type = await (table as PokerTableViewNew).getTourneyLobby()
        Logger.log(`PokerModalMiniTourney::getData - tourneyLobby: ${tourneyLobby}`)
        gameMiniTourney = await tourneyLobby?.getTableMiniTourneyDetails()
        Logger.log(`PokerModalMiniTourney::getData - gameMiniTourney: ${JSON.stringify(gameMiniTourney)}`)
      } else {
        Logger.log('PokerModalMiniTourney::getData - newGameEngine: false')
        gameMiniTourney = await (table as PokerTableView)?.c.getTourneyDetails(Number(tourneyId), Number(gameType))
      }

      Logger.log(`PokerModalMiniTourney::getData - gameMiniTourney: ${JSON.stringify(gameMiniTourney)}`)

      const gameState: GameState = table?.c.gameState
      if (gameMiniTourney?.success) {

        // NOTE: For NGE, we will not get from game-state, instead we already have this in gameMiniTourney?.data
        const rebuyEndLevel: number = table?.newGameEngine ? 0 : (gameState?.rebuyEndLevel || 0)
        const gameTourneyStakeDetails = table?.newGameEngine ? [] : (gameState?.gameTourneyStakeDetails || [])

        miniTourneyDataRef.current = {
          loaded: true,
          gameMiniTourney: gameMiniTourney.data,
          gameTourneyStakeDetails,
          rebuyEndLevel,
          roomId: table?.roomId,
          error: false
        }
      } else {
        miniTourneyDataRef.current = { ...InitialMiniTourneyData, loaded: true, roomId: table?.roomId, error: true }
      }
      putData()
    } catch (error) {
      Logger.error('PokerModalMiniTourney::getData - error', error)
      miniTourneyDataRef.current = { ...InitialMiniTourneyData, loaded: true, roomId: table?.roomId, error: true }
      putData()
    }
  }).current

  const show = useRef(() => {
    setSelectedTab(TAB_ITEMS.RANKING)
    getData()
  }).current

  const hide = useRef(() => {
    pokerMiniTourneyModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setSelectedTab(TAB_ITEMS.NONE)
    setMiniTourneyData(InitialMiniTourneyData)
    isModalOpen.current = false
    miniTourneyDataRef.current = null
  }).current

  const onModalShow = useRef(() => {
    isModalOpen.current = true
    putData()
  }).current

  const onTablePress = useRef(async (tableId: string | undefined) => {
    const isOpenTable = store.PokerTables.openTablesRoomIds.includes(tableId)
    const table = store.PokerTables.activeTable as PokerTableType
    if (isOpenTable) {
      hide()
    } else {
      let result: { success: boolean; data: ObjectType | null } = { success: false, data: null }
      // get data from NGE tourney lobby
      if (table?.newGameEngine) {
        const tourneyLobby = await (table as PokerTableViewNew).getTourneyLobby()
        const tourneyTable = tourneyLobby?.observeTable(tableId)
        if (tourneyTable) {
          result.success = true
          result.data = tourneyTable
        }
      } else {
        result = await (table as PokerTableView)?.c?.spectateTourneyTable(Number(tableId), 2, store.AuthStore.userNickname)
      }
      const { data: tableInfo, success } = result
      if (success) {
        if (tableInfo && Number(tableInfo.maxPlayers) <= 8) {
          if (store.PokerTables.canJoinTables) {
            hide()
            await delay(200)
            navigation.navigate('PokerTableMain', { openTableIds: [tableInfo], disableAnimation: true })
          } else {
            Alert.alert(translate('commonMessages.maximumTableOpened'), translate('commonMessages.3TablesAllowed'), [
              { text: 'OK', onPress: undefined }
            ])
          }
        } else {
          Logger.warn('Current app does not support 9-player tables!')
        }
      }
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const MiniTourneyTabs = useMemo(() => {
    Logger.log(`PokerModalMiniTourney::MiniTourneyTabs - selectedTab: ${selectedTab}`)

    const TABS = [TAB_ITEMS.RANKING, TAB_ITEMS.PRIZE, TAB_ITEMS.TABLES, TAB_ITEMS.BLINDS]
    return (
      <>
        <View style={styles.TabsContainer}>
          {Object.values(TABS).map((item) => <CustomTouchableOpacity key={`mini-tourney-tab-${item}`} onPress={() => onPress(item)} style={styles.TabBar} activeOpacity={1}>
            <View style={styles.TabLabelContainer} >
              <CustomFastText style={styles.TabLabelText}>{item}</CustomFastText>
            </View>
            <View style={[styles.ActiveTabIndicator, { backgroundColor: selectedTab === item ? colors.palette.blueE7 : colors.modalHeaderBackgroundColor }]} />
          </CustomTouchableOpacity>
          )}
        </View>
      </>
    )
  }, [onPress, selectedTab])

  const SelectedTabData = useMemo(() => {
    Logger.log(`PokerModalMiniTourney::SelectedTabData - miniTourneyData: ${JSON.stringify(miniTourneyData)}`)
    const table = store.PokerTables.activeTable as PokerTableType
    switch (selectedTab) {
      case TAB_ITEMS.PRIZE:
        return <PrizeList clubbedPrizeList={clubbedPrizeList} playerEntriesList={playerEntriesList} />
      case TAB_ITEMS.TABLES:
        return <TableList tableList={tableList} onTablePress={onTablePress} />
      case TAB_ITEMS.BLINDS:
        return (
          <BlindList
            stakeDetails={table?.newGameEngine ? stakeDetails : miniTourneyData.gameTourneyStakeDetails}
            currentLevel={tourneyDetails?.currentLevel}
            rebuyEndLevel={table?.newGameEngine ? tourneyDetails.rebuyEndLevel : miniTourneyData.rebuyEndLevel}
          />
        )
      case TAB_ITEMS.RANKING:
        return (
          <RankingList
            isBounty={tourneyDetails?.isBounty}
            playerEntriesList={playerEntriesList}
            lateRegAvailable={tourneyDetails?.lateRegAvailable}
            prizeList={prizeList}
            winnerList={winnerList}
            remainingPlayers={tourneyDetails?.remainingPlayers}
            status={tourneyDetails?.status}
            onTablePress={onTablePress}
            startingStake={tourneyDetails?.startingStake}
          />
        )
      default:
        return null
    }
  }, [selectedTab, miniTourneyData])

  if (selectedTab === TAB_ITEMS.NONE) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalMiniTourney'}
      ref={pokerMiniTourneyModalRef}
      onBackdropPress={hide}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.MainContainer}
      onModalHide={onModalHide}
      onModalShow={onModalShow}
      enableSwipe={Device.isIOS}
      modalType={ModalType.REANIMATED}
    >
      <View style={styles.FlexOne}>
        {!miniTourneyData.loaded
          ? <Loader />
          : <>
            <View style={styles.InsetTopView}/>
            {!miniTourneyData.error
              ? (
                <View style={styles.Container}>
                  <TourneyHeader tourneyDetails={tourneyDetails} isAddOnAvailable={isAddOnAvailable} gameLevel={gameLevel}/>
                  <View style={styles.BottomContainer}>
                    {MiniTourneyTabs}
                    {SelectedTabData}
                  </View>
                </View>
              )
              : (
                <GenericErrorLottie
                  containerStyle={styles.LottieError}
                  detail={translate('pokerTable.miniTourneyFailed')}
                  lottieSource={images.image_no_results}
                  isLottie={false}
                  isImage={true}
                />
              )
            }
          </>
        }
      </View>
    </SwipeModal>
  )
}))

PokerModalMiniTourney.displayName = 'PokerModalMiniTourney'
