import React, { forwardRef, memo, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomText, CustomTouchableOpacity, GenericErrorLottie, ModalType, SwipeModal } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { AppHaptics, Device, images } from '@utils'
import { Logger } from '@services'

import { TourneyHeader } from './components/tourney-header/tourney-header'
import { RankingList } from './components/ranking-list/ranking-list'
import { PrizeList } from './components/prize-list/prize-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'
import { PokerTableMiniTourneyModel, PokerTableStakeDetails } from '../../poker-table-main/poker-table-main-state.props'

import { PokerModalMiniTourneyComponentProps, PokerModalMiniTourneyContainerStyleProps, PokerModalMiniTourneyProps } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'
import { colors } from '@theme'

const TABS = {
  RANKING: 'Ranking',
  PRIZE: 'Prize',
  TABLES: 'Tables',
  BLINDS: 'Blinds',
}

const PokerModalMiniTourneyComponent = memo(forwardRef((props: PokerModalMiniTourneyComponentProps, ref) => {
  const { data, stakeDetails, onTablePress, onHide, renderContent, showLoader, setShowLoader, onShow, error } = props

  const pokerMiniTourneyModalRef = useRef(null)

  const store = useStores()

  const { tourneyDetails, playerEntriesList, tableList, prizeList, isAddOnAvailable, gameLevel, clubbedPrizeList } = data || { }

  const [selectedTab, setSelectedTab] = useState<string>(TABS.RANKING)

  const loaderContainerStyle: PokerModalMiniTourneyContainerStyleProps = useMemo(() => {
    return showLoader ? { display: 'flex', position: 'absolute' } : { display: 'none', position: 'relative' }
  }, [showLoader])

  const onTabPress = () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }

  const show = useRef(() => {
    pokerMiniTourneyModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    pokerMiniTourneyModalRef.current?.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onPress = useRef((tab: string) => {
    setSelectedTab(tab)
    onTabPress()
  }).current

  const SelectedTabData = useCallback(() => {
    switch (selectedTab) {
      case TABS.PRIZE:
        return <PrizeList clubbedPrizeList={clubbedPrizeList} playerEntriesList={playerEntriesList} />
      case TABS.TABLES:
        return <TableList tableList={tableList} onTablePress={onTablePress} />
      case TABS.BLINDS:
        return <BlindList stakeDetails={stakeDetails} currentLevel={tourneyDetails?.currentLevel} />
      case TABS.RANKING:
        return <RankingList
          isBounty={tourneyDetails?.isBounty}
          playerEntriesList={playerEntriesList}
          lateRegAvailable={tourneyDetails?.lateRegAvailable}
          prizeList={prizeList}
          remainingPlayers={tourneyDetails?.remainingPlayers}
          status={tourneyDetails?.status}
          onTablePress={onTablePress}
        />
      default:
        return null
    }
  }, [selectedTab, data])

  return (
    <SwipeModal
      tag={'PokerModalMiniTourney'}
      ref={pokerMiniTourneyModalRef}
      loaderContainerStyle={loaderContainerStyle}
      showLoader={showLoader}
      onBackdropPress={hide}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      modalStyle={styles.Modal}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
      lazy={true}
      renderContent={renderContent}
      onModalHide={onHide}
      onModalShow={onShow}
      modalType={Device.isAndroid ? ModalType.NON_GESTURE : ModalType.REANIMATED}
    >
      <View style={styles.InsetTopView}/>
      {!error
        ? <View style={styles.Container} onLayout={() => setShowLoader(false)}>
          <TourneyHeader tourneyDetails={tourneyDetails} isAddOnAvailable={isAddOnAvailable} gameLevel={gameLevel} prizeList={prizeList} />
          <View style={styles.BottomContainer}>
            <View style={styles.TabsContainer}>
              {Object.values(TABS).map((tab) => <CustomTouchableOpacity key={tab} onPress={() => onPress(tab)} style={styles.TabBar} activeOpacity={1}>
                  <View style={styles.TabLabelContainer} >
                    <CustomText style={styles.TabLabelText}>{tab}</CustomText>
                  </View>
                  <View style={[styles.ActiveTabIndicator, { backgroundColor: selectedTab === tab ? colors.palette.blueE7 : colors.palette.black1C }]} />
                </CustomTouchableOpacity>
              )}
            </View>
            <SelectedTabData />
          </View>
        </View>
        : <GenericErrorLottie
          containerStyle={styles.LottieError}
          detail={translate(`pokerTable.miniTourneyFailed`)}
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      }
    </SwipeModal>
  )
}))

interface MiniTourneyData {
  loaded: boolean,
  error: boolean,
  gameMiniTourney: PokerTableMiniTourneyModel[],
  gameTourneyStakeDetails: PokerTableStakeDetails[],
  roomId: number|null
}

const initialState = { loaded: false, gameMiniTourney: [], gameTourneyStakeDetails: [], roomId: null, error: false }

export const PokerModalMiniTourney = forwardRef((_props: PokerModalMiniTourneyProps, ref) => {

  const store = useStores()
  const navigation = useNavigation()
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}

  const [data, setData] = useState<MiniTourneyData>(initialState)
  const [showLoader, setShowLoader] = useState<boolean>(false)

  const miniTourneyRef = useRef(null)

  const isModalOpen = useRef(false)
  const miniTourneyData = useRef(null)

  const onTablePress = useRef(async (tableId) => {
    const isOpenTable = store.PokerTables.openTablesRoomIds.includes(tableId)
    if (isOpenTable) {
      miniTourneyRef.current?.hide()
    } else {
      const { success, data: tableInfo } = await store.PokerTables.activeTable.c.spectateTourneyTable(tableId, 2, store.AuthStore.userNickname)
      if (success) {
        if (tableInfo && tableInfo.maxPlayers <= 8) {
          if (store.PokerTables.canJoinTables) {
            miniTourneyRef.current?.hide()
            navigation.navigate('PokerTableMain', { openTableIds: [tableInfo], disableAnimation: true })
          } else {
            Alert.alert(
              translate('commonMessages.maximumTableOpened'),
              translate('commonMessages.3TablesAllowed'),
              [{ text: 'OK', onPress: () => {} }])
          }
        } else {
          Logger.warn('Current app does not support 9-player tables!')
        }
      }
    }
  }).current

  const putData = useRef(() => {
    if (isModalOpen.current && miniTourneyData.current) {
      setData(miniTourneyData.current)
      setShowLoader(false)
    }
  }).current

  const getMiniTourneyData = useRef(async () => {
    const table = store.PokerTables.activeTable
    const gameState = table?.c.gameState
    const { tourneyId, gameType } = table || {}
    const gameMiniTourney = await table.c.getTourneyDetails(tourneyId, gameType)
    if (gameMiniTourney?.success) {
      const { gameTourneyStakeDetails } = gameState
      miniTourneyData.current = {
        loaded: true,
        gameMiniTourney: gameMiniTourney.data,
        gameTourneyStakeDetails,
        roomId: table.roomId,
        error: false,
      }
    } else {
      miniTourneyData.current = { ...initialState, loaded: true, roomId: table.roomId, error: true }
    }
    putData()
  }).current

  const onShow = useRef(async () => {
    isModalOpen.current = true
    putData()
  }).current

  const onHide = useRef(() => {
    isModalOpen.current = false
    miniTourneyData.current = null
    setShowLoader(false)
    setData(initialState)
  }).current

  const show = useCallback(async () => {
    if (store.PokerTables.activeTable?.connected) {
      setShowLoader(true)
      miniTourneyRef.current?.show()
      await getMiniTourneyData()
    }
  }, [store.PokerTables.activeTable])

  const hide = useRef(() => {
    miniTourneyRef.current?.hide()
    setShowLoader(false)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalMiniTourneyComponent
      ref={miniTourneyRef}
      data={data.gameMiniTourney}
      stakeDetails={gameState?.gameTourneyStakeDetails || []}
      onTablePress={onTablePress}
      renderContent={data.loaded}
      error={data.error}
      showLoader={showLoader}
      setShowLoader={setShowLoader}
      onHide={onHide}
      onShow={onShow}
    />
  )
})
