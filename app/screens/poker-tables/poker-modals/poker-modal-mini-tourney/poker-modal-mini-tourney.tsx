import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { GenericErrorLottie, SwipeModal } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { AppHaptics, images } from '@utils'
import { Logger } from '@services'

import { TourneyHeader } from './components/tourney-header/tourney-header'
import { CustomisedTabBar } from './components/tab/tab'
import { RankingList } from './components/ranking-list/ranking-list'
import { PrizeList } from './components/prize-list/prize-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'
import { PokerTableMiniTourneyModel, PokerTableStakeDetails } from '../../poker-table-main/poker-table-main-state.props'

import { PokerModalMiniTourneyComponentProps, PokerModalMiniTourneyProps } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'

const PokerModalMiniTourneyComponent = memo(forwardRef((props: PokerModalMiniTourneyComponentProps, ref) => {
  const { data, stakeDetails, onTablePress, onHide, renderContent, loaderContainerRef, loaderRef, onShow, error } = props

  const pokerMiniTourneyModalRef = useRef(null)
  const mainContainerRef = useRef<View>(null)

  const store = useStores()

  const { tourneyDetails, playerEntriesList, tableList, prizeList, isAddOnAvailable, gameLevel, clubbedPrizeList } = data || { }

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

  const onModalHide = useRef(() => {
    onHide()
  }).current

  const onLayout = () => {
    mainContainerRef?.current?.measure(() => {
      loaderContainerRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
      loaderRef?.current?.setNativeProps({ animating: false })
    })
  }

  return (
    <SwipeModal
      tag={'PokerModalMiniTourney'}
      ref={pokerMiniTourneyModalRef}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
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
      onModalHide={onModalHide}
      onModalShow={onShow}
    >
      <View style={styles.InsetTopView}/>
      {!error
        ? <View ref={mainContainerRef} style={styles.Container} onLayout={onLayout}>

          <TourneyHeader tourneyDetails={tourneyDetails} isAddOnAvailable={isAddOnAvailable} gameLevel={gameLevel} prizeList={prizeList} />

          <View style={styles.BottomContainer}>
            <CustomisedTabBar
              onTabPress={onTabPress}
              state={{
                routes: [
                  { name: 'Ranking' },
                  { name: 'Prize' },
                  { name: 'Tables' },
                  { name: 'Blinds' },
                ],
              }}
              tabs={[
                {
                  Tab: RankingList,
                  props: {
                    isBounty: tourneyDetails?.isBounty,
                    playerEntriesList,
                    lateRegAvailable: tourneyDetails?.lateRegAvailable,
                    prizeList,
                    remainingPlayers: tourneyDetails?.remainingPlayers,
                    status: tourneyDetails?.status,
                    tableList,
                    onTablePress
                  }
                },
                {
                  Tab: PrizeList,
                  props: {
                    clubbedPrizeList,
                    playerEntriesList
                  }
                },
                { Tab: TableList, props: { tableList, onTablePress } },
                { Tab: BlindList, props: { stakeDetails, currentLevel: tourneyDetails?.currentLevel } },
              ]}
            />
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

export const PokerModalMiniTourney = forwardRef((props: PokerModalMiniTourneyProps, ref) => {

  const store = useStores()
  const navigation = useNavigation()
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const [data, setData] = useState<MiniTourneyData>(initialState)

  const miniTourneyRef = useRef(null)

  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)

  const isModalOpen = useRef(false)
  const miniTourneyData = useRef(null)

  const loaderHide = useRef(() => {
    loaderContainerRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
    loaderRef?.current?.setNativeProps({ animating: false })
  }).current

  const loaderShow = useRef(() => {
    loaderContainerRef?.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    loaderRef?.current?.setNativeProps({ animating: true })
  }).current

  const onTablePress = useCallback(async item => {
    const isOpenTable = openTablesRoomIds.includes(item.tableId)
    if (isOpenTable) {
      miniTourneyRef.current?.hide()
    } else {
      const { success, data: tableInfo } = await store.PokerTables.activeTable.c.spectateTourneyTable(item.tableId, item.gameType, store.AuthStore.userNickname)
      if (success) {
        if (tableInfo && tableInfo.maxPlayers <= 8) {
          if (store.PokerTables.canJoinTables) {
            miniTourneyRef.current?.hide()
            navigation.navigate('PokerTableMain', { openTableIds: [tableInfo], disableAnimation: true })
          } else {
            Alert.alert(
              translate('commonMessages.maximumTableOpened'),
              translate('commonMessages.3TablesAllowed'),
              [
                { text: 'OK', onPress: () => { } },
              ],
            )
          }
        } else {
          Logger.warn('Current app does not support 9-player tables!')
        }
      }
    }

  }, [])

  const putData = useRef(() => {
    if (isModalOpen.current && miniTourneyData.current) {
      setData(miniTourneyData.current)
      loaderHide()
    }
  }).current

  const getMiniTourneyData = useRef(async () => {
    const table = store.PokerTables.activeTable
    const gameState = store.PokerTables.activeTable.c.gameState
    const { tourneyId, gameType } = table || { }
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
    loaderHide()
    setData(initialState)
  }).current

  const show = async () => {
    if (store.PokerTables.activeTable && store.PokerTables.activeTable.connected) {
      loaderShow()
      miniTourneyRef.current?.show()
      await getMiniTourneyData()
    }
  }

  const hide = () => {
    miniTourneyRef.current?.hide()
    loaderHide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalMiniTourneyComponent
      ref={miniTourneyRef}
      data={data.gameMiniTourney}
      stakeDetails={gameState?.gameTourneyStakeDetails || []}
      onTablePress={onTablePress}
      renderContent={data.loaded}
      error={data.error}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      onHide={onHide}
      onShow={onShow}
    />
  )
})
