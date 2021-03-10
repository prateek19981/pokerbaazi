import React, {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useCallback,
  useEffect, useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { ActivityIndicator, Alert, View } from 'react-native'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import * as Haptics from 'expo-haptics'
import { SwipeModal } from '@components'
import { styles } from './poker-modal-mini-tourney.styles'
import { colors } from '@theme'
import { TourneyHeader } from './components/tourney-header/tourney-header'
import { CustomisedTabBar } from './components/tab/tab'
import { RankingList } from './components/ranking-list/ranking-list'
import { PrizeList } from './components/prize-list/prize-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'
import { PokerModalMiniTourneyComponentProps, PokerModalMiniTourneyProps } from './poker-modal-mini-tourney.props'
import { PokerTableMiniTourneyModel, PokerTableStakeDetails } from '../poker-table-main/poker-table-main-state.props'

const PokerModalMiniTourneyComponent = memo(forwardRef((props: PokerModalMiniTourneyComponentProps, ref) => {
  const { data, stakeDetails, onTablePress, onHide, renderContent, loaderContainerRef, loaderRef, setModalOpen } = props
  const store = useStores()

  const pokerMiniTourneyModalRef = useRef(null)
  const mainContainerRef = useRef<View>(null)

  const {
    tourneyDetails,
    playerEntriesList,
    tableList,
    prizeList,
    winnerList,
    isAddOnAvailable,
    gameLevel
  } = data || { }

  const onTabPress = (index) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
  }

  useImperativeHandle(ref, () => ({
    show: pokerMiniTourneyModalRef.current.show,
    hide: pokerMiniTourneyModalRef.current.hide
  }))

  const onModalHide = useRef(() => {
    store.PokerTables.setShowMiniTourneyLobby(false)
    onHide()
  }).current

  const onLayout = () => {
    mainContainerRef.current &&
    mainContainerRef.current.measure(() => {
      loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
    })
  }

  // console.log('PokerModalMiniTourney Render')

  return (
    <SwipeModal
      tag={'PokerModalMiniTourney'}
      ref={pokerMiniTourneyModalRef}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      onBackdropPress={() => { store.PokerTables.setShowMiniTourneyLobby(false) }}
      onModalHide={onModalHide}
      onModalShow={setModalOpen}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
      lazy={true}
      renderContent={renderContent}
    >
      <View style={styles.InsetTopView}/>
      <View ref={mainContainerRef} style={styles.Container} onLayout={onLayout}>

        <TourneyHeader tourneyDetails={tourneyDetails} isAddOnAvailable={isAddOnAvailable} gameLevel={gameLevel}/>

        <View style={styles.BottomContainer}>
          <CustomisedTabBar
            onTabPress={onTabPress}
            state={{
              routes: [
                { name: 'Ranking' },
                { name: 'Prize' },
                { name: 'Tables' },
                { name: 'Blinds' },
              ]
            }}
            tabs={[
              { Tab: RankingList, props: { isBounty: tourneyDetails?.isBounty, playerEntriesList } },
              { Tab: PrizeList, props: { prizeList, winnerList } },
              { Tab: TableList, props: { tableList, onTablePress } },
              { Tab: BlindList, props: { stakeDetails } }
            ]}
          />
        </View>
      </View>
    </SwipeModal>
  )
}))

export const PokerModalMiniTourney: Component<PokerModalMiniTourneyProps> = observer((props) => {

  const store = useStores()
  const navigation = useNavigation()

  const isVisible = store.PokerTables.showMiniTourneyLobby.isVisible

  const [data, setData] = useState<{ loaded: boolean, gameMiniTourney: PokerTableMiniTourneyModel[], gameTourneyStakeDetails: PokerTableStakeDetails[], roomId: number|null }>
  ({ loaded: false, gameMiniTourney: [], gameTourneyStakeDetails: [], roomId: null })

  const pokerTableModalRef = useRef(null)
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

    const { success, data: tableInfo } = await store.PokerTables.activeTable.c.spectateTourneyTable(item.tableId, item.gameType, store.AuthDetails.userNickname)
    if (success) {
      if (tableInfo && tableInfo.maxPlayers <= 8) {
        if (store.PokerTables.canJoinTables) {
          miniTourneyRef.current.hide()
          navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] })
        } else {
          Alert.alert(
            'Maximum Tables Opened',
            'You are only allowed to open 3 tables at a time',
            [
              // { text: 'Go to my tables', onPress: () => { navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] }) } },
              { text: 'OK', onPress: () => { } },
            ],
          )
        }
      } else {
        console.warn('Current app does not support 9-player tables!')
      }
    }

  }, [])

  const getData = useRef(async () => {
    const table = store.PokerTables.activeTable
    const gameState = useGameState(table.roomId)
    const { gameTourneyStakeDetails } = gameState.state
    const { tourneyId, gameType } = table || { }

    const gameMiniTourney = await table.c.getTourneyDetails(tourneyId, gameType)
    setData({ loaded: true, gameMiniTourney, gameTourneyStakeDetails, roomId: table.roomId })

    if (isModalOpen.current) {
      loaderHide()
    }
    isDataReceived.current = true
  }).current

  const onHide = () => {
    setData({ loaded: false, gameMiniTourney: [], gameTourneyStakeDetails: [], roomId: null })
    loaderHide()
  }

  const showModal = () => {
    loaderShow()
    miniTourneyRef.current && miniTourneyRef.current.show()
  }

  const hideModal = () => {
    miniTourneyRef.current && miniTourneyRef.current.hide()
    loaderHide()
  }

  useEffect(() => {
    (async () => {
      if (store.PokerTables.activeTable && store.PokerTables.activeTable.connected && isVisible) {
        showModal()
        await getData()
      } else {
        hideModal()
      }

    })()
  }, [isVisible])

  // console.log('PokerModalMiniTourney Wrapper Render')

  return (
    <PokerModalMiniTourneyComponent
      ref={miniTourneyRef}
      data={data.gameMiniTourney}
      stakeDetails={data.gameTourneyStakeDetails}
      onTablePress={onTablePress}
      renderContent={data.loaded}
      onHide={onHide}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      setModalOpen={setModalOpen}
    />
  )
})
