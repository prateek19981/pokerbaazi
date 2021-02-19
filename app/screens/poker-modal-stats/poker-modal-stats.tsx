import React, {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { convertNumberToCommasKLC, images } from '@utils'
import { ActivityIndicator, Text, View } from 'react-native'
import { styles } from './poker-modal-stats.styles'
import { CustomImage, PieChart, SwipeModal } from '@components'
import { colors } from '@theme'
import { FlatList } from "react-native-gesture-handler"

interface PokerModalStatsProps {
  lazy: boolean
}

const stats = images['image_stats']
const ITEM_HEIGHT = 40

const getPercent = (value, total) => {
  if (total && value && total > 0 && value > 0) {
    return (value / total) * 100
  }
  return 0
}

interface PokerModalStatsComponentProps{
  username: string
  isSeated: boolean
  lazy: boolean
  userStats: any
  profitLossData: any
  time: number
  getData: () => Promise<void>
  onHide: () => void
}

const PokerModalStatsComponent = memo(forwardRef((props: PokerModalStatsComponentProps, ref) => {
  const store = useStores()
  const {
    username,
    userStats,
    profitLossData,
    isSeated,
    time,
    lazy,
    onHide,
    getData
  } = props

  const {
    flopSeen = 0,
    flopSeenOnBB = 0,
    flopSeenOnSB = 0,
    flopSeenOther = 0,
    noShowDown = 0,
    numberOfPlayedHands = 0,
    profit = 0,
    showDown = 0,
    wonHands = 0,
  } = userStats || { }

  const gameStatsModalRef = useRef(null)
  const gameloaderRef = useRef<View>(null)
  const gameContentRef = useRef<View>(null)
  const sessionloaderRef = useRef<View>(null)
  const sessionContentRef = useRef<View>(null)
  const contentRef = useRef<View>(null)
  const preRenderLoaderRef = useRef<View>(null)

  const toggleLoader = useRef((loaderType: string, show: boolean) => {
    const loaderRef = loaderType === 'game' ? gameloaderRef : sessionloaderRef
    const contentRef = loaderType === 'game' ? gameContentRef : sessionContentRef

    if (show) {
      preRenderLoaderRef.current && preRenderLoaderRef.current.setNativeProps({ animating: true })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: true })
      contentRef.current && contentRef.current.setNativeProps({ display: 'none' })
    } else {
      preRenderLoaderRef.current && preRenderLoaderRef.current.setNativeProps({ animating: false })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
      contentRef.current && contentRef.current.setNativeProps({ display: 'flex' })
    }
  }).current

  const hide = useRef(() => {
    gameStatsModalRef.current.hide()
    gameloaderRef.current && gameloaderRef.current.setNativeProps({ animating: false })
    sessionloaderRef.current && sessionloaderRef.current.setNativeProps({ animating: false })
  }).current

  useImperativeHandle(ref, () => ({
    show: gameStatsModalRef.current.show,
    hide,
    toggleLoader
  }))

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const renderListItem = ({ item }) => {
    const isSelf = item.username === username
    const isProfit = item.profit > 0
    return (
      <View style={styles.ContentListItem}>
        <Text style={[styles.ContentListItemText, isSelf && styles.ContentTextForMe]}>{item.username}</Text>
        <Text style={[styles.ContentListCenterItemText, isSelf && styles.ContentTextForMe]}>{convertNumberToCommasKLC(item.buyIn, true, false, true)}</Text>
        <Text style={[styles.ContentListRightItemText, isSelf ? styles.ContentTextForMe : (!isProfit && styles.ContentListRightItemTextRed)]}>{(isProfit) ? '+' : ''}{convertNumberToCommasKLC(item.profit, true, false, true)}</Text>
      </View>
    )
  }

  const totalDown = showDown + noShowDown

  const onModalHide = useRef(() => {
    store.PokerTables.setShowGameStats(false)
    onHide()
  }).current

  return (
    <SwipeModal
      ref={gameStatsModalRef}
      tag={'PokerModalGameTableStats'}
      onBackdropPress={() => { store.PokerTables.setShowGameStats(false) }}
      onModalHide={onModalHide}
      onModalShow={!lazy ? getData : null}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      contentContainerStyle={styles.Container}
      animatedContainerStyle={styles.Container}
      lazy={lazy}
      loaderRef={preRenderLoaderRef}
    >
      <View style={styles.StatsContainer}>
        <View style={styles.GameResultContainer}>
          <View style={styles.HeaderContainer}>
            <CustomImage style={styles.StatsIcon} source={stats} />
            <Text style={styles.HeaderText}>Game Results</Text>
          </View>
          <Text style={styles.AntiBankingTimeText}>Anti Banking Time: {time} mins</Text>
          <View style={[styles.ListHeaderContainer, styles.PV8]}>
            <Text style={styles.ListHeaderTextLeft}>Player</Text>
            <Text style={styles.ListHeaderTextRight}>Buy-in</Text>
            <Text style={[styles.ListHeaderTextRight, styles.MR30]}>Winnings</Text>
          </View>
          <ActivityIndicator ref={gameloaderRef} style={styles.LoaderContainer} color={colors.palette.grey99} size={'large'} animating={false}/>
          <View ref={gameContentRef} style={styles.StatsContainer}>
            <FlatList
              style={styles.FlatList}
              data={profitLossData}
              renderItem={renderListItem}
              keyExtractor={item => item.username}
              getItemLayout={getItemLayout}
              ListEmptyComponent={() => <Text style={styles.EmptyGameResultLabel}>No statistics available</Text> }
              ItemSeparatorComponent={() => <View style={styles.FlatListSeparator} /> }
            />
          </View>
        </View>

        <View style={{ height: 340 }}>
          <Text style={[styles.HeaderText, styles.MV10]}>My Session Stats</Text>
          <View style={styles.ListHeaderContainer}>
            <Text style={styles.ListHeaderTextCenter}>Flop Seen</Text>
            <Text style={styles.ListHeaderTextCenter}>Hands Won</Text>
          </View>
          {
            isSeated
              ? (
                <>
                  <ActivityIndicator ref={sessionloaderRef} style={styles.LoaderContainer} color={colors.palette.grey99} size={'large'} animating={false}/>
                  <View ref={sessionContentRef} style={{ display: 'none' }}>
                    <View style={styles.Session}>
                      <PieChart
                        radius={35}
                        strokeWidth={5}
                        segmentPercents={[
                          getPercent(flopSeenOnSB, flopSeen),
                          getPercent(flopSeenOnBB, flopSeen),
                          getPercent(flopSeenOther, flopSeen),
                        ]}
                        gaugeText={flopSeen ?? '-'}
                        segmentColors={[colors.palette.green8B, colors.palette.orange43, colors.palette.red4E]}
                        gaugeTextStyle={styles.GaugeText}
                      />
                      <PieChart
                        radius={35}
                        strokeWidth={5}
                        segmentPercents={[getPercent(showDown, totalDown), getPercent(noShowDown, totalDown)]}
                        gaugeText={totalDown ?? '-'}
                        segmentColors={[colors.palette.green8B, colors.palette.orange43]}
                        gaugeTextStyle={styles.GaugeText}
                      />
                    </View>

                    <View style={styles.CheckBox}>
                      <View style={styles.SB}>
                        <View style={styles.ContentSB}/>
                        <Text style={styles.PieChartDiscriptionText}>On SB : {flopSeenOnSB ?? '-'}</Text>
                      </View>
                      <View style={styles.SB}>
                        <View style={styles.ContentSB}/>
                        <Text style={styles.PieChartDiscriptionText}>Showdown : {showDown ?? '-'}</Text>
                      </View>
                      <View style={styles.SB}>
                        <View style={styles.ContentBB}/>
                        <Text style={styles.PieChartDiscriptionText}>On BB : {flopSeenOnBB ?? '-'}</Text>
                      </View>
                      <View style={styles.SB}>
                        <View style={styles.ContentBB}/>
                        <Text style={styles.PieChartDiscriptionText}>No Showdown : {noShowDown ?? '-'}</Text>
                      </View>
                      <View style={styles.SB}>
                        <View style={styles.ContentOthers}/>
                        <Text style={styles.PieChartDiscriptionText}>Others : {flopSeenOther ?? '-'}</Text>
                      </View>
                    </View>
                    <Text style={styles.HandsPlayedText}>Hands Played : {numberOfPlayedHands ?? '-'}</Text>
                  </View>
                </>
              )
              : <View style={styles.NoDataTextContainer}>
                <Text style={styles.NoDataText}>No session data available...</Text>
              </View>
          }
        </View>
      </View>

    </SwipeModal>
  )
}))

export const PokerModalStats: Component<PokerModalStatsProps> = observer((props) => {

  const { lazy } = props

  const store = useStores()
  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showGameStats.isVisible

  const [list, setList] = useState({ userProfitLossList: [], gameStats: {} })
  const [renderData, setRenderData] = useState(lazy)

  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)
  const gameState = useGameState(tableIndex)

  const { userSeated, gameAntiBankingTime } = gameState.state || { }
  const gameStatsModalRef = useRef(null)

  const getData = async () => {
    const userProfitLossList = await table.c.getProfitLossDetails()
    let gameStatsData = { gameStats: { } }
    if (userSeated) {
      gameStatsData = await table.c.getUserStatistics()
    }

    setList({ userProfitLossList, gameStats: gameStatsData?.gameStats ?? { } })

    !lazy && setRenderData(true)

    gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader('session', false)
    gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader('game', false)
  }

  const onHide = () => {
    !lazy && setRenderData(false)
    setList({ userProfitLossList: [], gameStats: { } })
  }

  useEffect(() => {
    (async () => {
      if (table && table.connected && isVisible) {
        gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader('game', true)
        gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader('session', true)
        gameStatsModalRef.current && gameStatsModalRef.current.show()
        lazy && await getData()
      } else {
        gameStatsModalRef.current && gameStatsModalRef.current.hide()
      }
    })()
  }, [table && table.connected, isVisible])

  return (
    <PokerModalStatsComponent
      ref={gameStatsModalRef}
      username={store.AuthDetails.userNickname}
      userStats={list.gameStats}
      profitLossData={list.userProfitLossList}
      isSeated={userSeated}
      time={gameAntiBankingTime}
      lazy={renderData}
      onHide={onHide}
      getData={getData}
    />
  )
})
