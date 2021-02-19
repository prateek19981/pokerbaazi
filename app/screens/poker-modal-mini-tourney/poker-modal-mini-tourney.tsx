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
import { PokerModalMiniTourneyComponentProps } from './poker-modal-mini-tourney.props'

const PokerModalMiniTourneyComponent = memo(forwardRef((props: PokerModalMiniTourneyComponentProps, ref) => {
  const { data, stakeDetails, onTablePress, lazy, getData, onHide } = props
  const store = useStores()
  const unsubscribe = useRef(null)
  const pokerMiniTourneyModalRef = useRef(null)
  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const contentRef = useRef<View>(null)

  const {
    tourneyDetails,
    playerEntriesList,
    tableList,
    prizeList,
    winnerList,
    isAddOnAvailable,
    gameLevel
  } = data || { }

  const toggleLoader = useRef((show: boolean) => {
    if (show) {
      loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'flex' })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: true })
      contentRef.current && contentRef.current.setNativeProps({ display: 'none' })
    } else {
      contentRef.current && contentRef.current.setNativeProps({ display: 'flex' })
      loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none' })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
    }
  }).current

  const hide = useRef(() => {
    pokerMiniTourneyModalRef.current.hide()
    loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
  }).current

  const onTabPress = (index) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
  }

  useImperativeHandle(ref, () => ({
    show: pokerMiniTourneyModalRef.current.show,
    hide,
    toggleLoader
  }))

  const onModalHide = useRef(() => {
    store.PokerTables.setShowMiniTourneyLobby(false)
    onHide()
  }).current

  return (
    <SwipeModal
      tag={'PokerTourneyLobby'}
      ref={pokerMiniTourneyModalRef}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      onBackdropPress={() => { store.PokerTables.setShowMiniTourneyLobby(false) }}
      onModalHide={onModalHide}
      onModalShow={!lazy ? getData : null}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
      lazy={lazy}
    >
      <View ref={loaderContainerRef} style={styles.LoaderContainer}>
        <ActivityIndicator ref={loaderRef} size={'large'} color={colors.palette.grey99} animating={false}/>
      </View>

      <View ref={contentRef} style={styles.Container}>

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

interface PokerModalMiniTourneyProps {
  lazy: boolean
}

export const PokerModalMiniTourney: Component<PokerModalMiniTourneyProps> = observer((props) => {

  const { lazy } = props

  const store = useStores()
  const navigation = useNavigation()

  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showMiniTourneyLobby.isVisible
  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)

  const gameState = useGameState(tableIndex)

  const { tourneyId, gameType } = table || { }
  const { gameTourneyStakeDetails } = gameState.state || { }

  const pokerTableModalRef = useRef(null)
  const miniTounreyRef = useRef(null)

  const [list, setList] = useState([])
  const [renderData, setRenderData] = useState(lazy)

  const onTablePress = useCallback(async item => {

    const tableInfo = await table.c.spectateTourneyTable(item.tableId, item.gameType)
    if (tableInfo && tableInfo.maxPlayers <= 8) {
      if (store.PokerTables.canJoinTables) {
        miniTounreyRef.current.hide()
        navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] })
      } else {
        Alert.alert(
          'Maximum Tables Opened',
          'You are only allowed to open 3 tables at a time',
          [
            // { text: 'Go to my tables', onPress: () => { navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] }) } },
            { text: 'OK', onPress: () => { } }
          ]
        )
      }
    } else {
      console.warn('Current app does not support 9-player tables!')
    }

  }, [table])

  const getData = async () => {

    const gameMiniTourney = await table.c.getTourneyDetails(tourneyId, gameType)
    setList(gameMiniTourney)
    !lazy && setRenderData(true)
    miniTounreyRef.current && miniTounreyRef.current.toggleLoader(false)
  }

  const onHide = () => {
    !lazy && setRenderData(false)
    setList([])
  }

  useEffect(() => {
    (async () => {
      if (table && table.connected && isVisible) {
        miniTounreyRef.current.show()
        miniTounreyRef.current && miniTounreyRef.current.toggleLoader(true)
        lazy && await getData()
      } else {
        miniTounreyRef.current.hide()
        miniTounreyRef.current && miniTounreyRef.current.toggleLoader(false)
      }

    })()
  }, [table && table.connected, isVisible])

  return (
    <PokerModalMiniTourneyComponent
      ref={miniTounreyRef}
      data={list}
      stakeDetails={gameTourneyStakeDetails}
      onTablePress={onTablePress}
      lazy={renderData}
      getData={getData}
      onHide={onHide}
    />
  )
})
