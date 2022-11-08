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
  const { data, stakeDetails, onTablePress, onHide, renderContent, loaderContainerRef, loaderRef, setModalOpen, error } = props

  const pokerMiniTourneyModalRef = useRef(null)
  const mainContainerRef = useRef<View>(null)

  const store = useStores()

  const { tourneyDetails, playerEntriesList, tableList, prizeList, isAddOnAvailable, gameLevel } = data || { }

  const onTabPress = () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }

  const show = () => {
    pokerMiniTourneyModalRef.current?.show()
  }

  const hide = () => {
    pokerMiniTourneyModalRef.current?.hide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  const onModalHide = useRef(() => {
    hide()
    onHide()
  }).current

  const onLayout = () => {
    mainContainerRef.current &&
    mainContainerRef.current.measure(() => {
      loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
    })
  }

  return (
    <SwipeModal
      tag={'PokerModalMiniTourney'}
      ref={pokerMiniTourneyModalRef}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      onBackdropPress={() => { hide() }}
      onModalHide={onModalHide}
      onModalShow={setModalOpen}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      modalStyle={styles.Modal}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
      lazy={true}
      renderContent={renderContent}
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
                    prizeList,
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

export const PokerModalMiniTourney = forwardRef((props: PokerModalMiniTourneyProps, ref) => {

  const store = useStores()
  const navigation = useNavigation()
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const [data, setData] = useState<MiniTourneyData>
  ({ loaded: false, gameMiniTourney: [], gameTourneyStakeDetails: [], roomId: null, error: false })

  const miniTourneyRef = useRef(null)

  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const isModalOpen = useRef(false)
  const isDataReceived = useRef(false)

  const loaderHide = () => {
    loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
  }

  const setModalOpen = () => {
    if (isDataReceived.current) {
      loaderHide()
    }
    isModalOpen.current = true
  }

  const loaderShow = () => {
    loaderContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    loaderRef.current.setNativeProps({ animating: true })
  }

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

  const getData = useRef(async (gameState) => {
    const table = store.PokerTables.activeTable
    const { tourneyId, gameType } = table || { }
    const gameMiniTourney = await table.c.getTourneyDetails(tourneyId, gameType)

    if (gameMiniTourney.success) {
      const { gameTourneyStakeDetails } = gameState
      setData({ loaded: true, gameMiniTourney: gameMiniTourney.data, gameTourneyStakeDetails, roomId: table.roomId, error: false })
    } else {
      setData({ loaded: true, gameMiniTourney: [], gameTourneyStakeDetails: [], roomId: table.roomId, error: true })
    }

    if (isModalOpen.current) {
      loaderHide()
    }
    isDataReceived.current = true
  }).current

  const onHide = () => {
    setData({ loaded: false, gameMiniTourney: [], gameTourneyStakeDetails: [], roomId: null, error: false })
    loaderHide()
  }

  const show = async (gameState) => {
    if (store.PokerTables.activeTable && store.PokerTables.activeTable.connected) {
      loaderShow()
      miniTourneyRef.current?.show()
      await getData(gameState)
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
      onHide={onHide}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      setModalOpen={setModalOpen}
    />
  )
})
