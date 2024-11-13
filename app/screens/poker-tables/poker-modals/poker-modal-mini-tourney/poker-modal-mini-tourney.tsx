import React, { forwardRef, JSX, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomTouchableOpacity, GenericErrorLottie, ModalType, SwipeModal, SwipeModalRef } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { AppHaptics, delay, Device, images } from '@utils'
import { Logger } from '@services'

import { TourneyHeader } from './components/tourney-header/tourney-header'
import { RankingList } from './components/ranking-list/ranking-list'
import { PrizeList } from './components/prize-list/prize-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'

import { InitialMiniTourneyData, MiniTourneyData, PokerModalMiniTourneyProps, TAB_ITEMS } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'
import { colors } from '@theme'

const Loader = (): JSX.Element => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

export const PokerModalMiniTourney = memo(forwardRef((_props: PokerModalMiniTourneyProps, ref) => {

  const [miniTourneyData, setMiniTourneyData] = useState<MiniTourneyData>(InitialMiniTourneyData)
  const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.NONE)

  const pokerMiniTourneyModalRef = useRef<SwipeModalRef>(null)
  const isModalOpen = useRef(false)
  const miniTourneyDataRef = useRef<MiniTourneyData | null>(null)

  const store = useStores()
  const navigation = useNavigation()

  const { tourneyDetails, playerEntriesList, tableList, prizeList, winnerList, isAddOnAvailable, gameLevel, clubbedPrizeList, stakeDetails } = miniTourneyData.gameMiniTourney || { }

  const onTabPress = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }).current

  const onPress = useRef((tab: TAB_ITEMS) => {
    setSelectedTab(tab)
    onTabPress()
  }).current

  const putData = useRef(() => {
    if (isModalOpen.current && miniTourneyDataRef.current) {
      setMiniTourneyData(miniTourneyDataRef.current)
    }
  }).current

  const getNGETourney = useRef(async () => {
    const table = store.PokerTables.activeTable
    let tourneyInfo
    if (!table?.tourneyLobby?.tourneyId) {
      tourneyInfo = await table?.c.getTourneyLobby()
      if (table && tourneyInfo.tourneyId) {
        table.setTourneyLobby(tourneyInfo)
      } else {
        return null
      }
    } else {
      tourneyInfo = table.tourneyLobby
    }
    return tourneyInfo?.serverUrl ? store.HomeTourneyDetailsV2.createTourney(`poker-table-${table.id}`, tourneyInfo) : null
  }).current

  const getData = useRef(async () => {
    const table = store.PokerTables.activeTable
    const gameState = table?.c.gameState
    const { tourneyId, gameType } = table || {}

    let gameMiniTourney
    try {
      // get data from NGE tourney lobby
      if (table?.newGameEngine) {
        const tourneyLobby = await getNGETourney()
        gameMiniTourney = await tourneyLobby?.getTableMiniTourneyDetails()
      } else {
        gameMiniTourney = await table?.c.getTourneyDetails(tourneyId, gameType)
      }

      if (gameMiniTourney?.success) {
        const { gameTourneyStakeDetails, rebuyEndLevel = 0 } = gameState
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
      if (!gameState.gameName) {
        const gameName = gameMiniTourney?.data?.tourneyDetails?.tourneyName
        table?.c?.fireAnimationEvent('table-details-set-config', { gameName })
        table?.c?.gameState.setState({ gameName })
      }
    } catch (err) {
      Logger.error('Error in PokerModalMiniTourney getData', err)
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
    if (isOpenTable) {
      hide()
    } else {
      let result = { success: false, data: null }
      // get data from NGE tourney lobby
      if (store.PokerTables.activeTable?.newGameEngine) {
        const tourneyLobby = await getNGETourney()
        const tourneyTable = tourneyLobby?.observeTable(tableId)
        if (tourneyTable) {
          result.success = true
          result.data = tourneyTable
        }
      } else {
        result = await store.PokerTables.activeTable?.c?.spectateTourneyTable(tableId, 2, store.AuthStore.userNickname)
      }
      const { data: tableInfo, success } = result
      if (success) {
        if (tableInfo && tableInfo.maxPlayers <= 8) {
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
    switch (selectedTab) {
      case TAB_ITEMS.PRIZE:
        return <PrizeList clubbedPrizeList={clubbedPrizeList} playerEntriesList={playerEntriesList} />
      case TAB_ITEMS.TABLES:
        return <TableList tableList={tableList} onTablePress={onTablePress} />
      case TAB_ITEMS.BLINDS:
        return <BlindList stakeDetails={store.PokerTables.activeTable?.newGameEngine ? stakeDetails : miniTourneyData.gameTourneyStakeDetails} currentLevel={tourneyDetails?.currentLevel} rebuyEndLevel={miniTourneyData.rebuyEndLevel} />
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
