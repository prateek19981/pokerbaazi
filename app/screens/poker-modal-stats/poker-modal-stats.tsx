import React, {
  forwardRef,
  FunctionComponent as Component,
  memo, MutableRefObject,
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
import { CustomImage, GenericErrorLottie, PieChart, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { FlatList } from "react-native-gesture-handler"
import { translate } from '../../i18n'
// import NoItemsLottie from '../../components/generic-error-lottie/assets/no-items-lottie.json'

interface PokerModalStatsProps { }

interface PokerModalStatsComponentProps{
  username: string
  isSeated: boolean
  renderContent: boolean
  userStats: any
  profitLossData: any
  time: number
  onHide: () => void
  setModalOpen: () => void
  loaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
}

const stats = images['image_stats']
const ITEM_HEIGHT = 40

const getPercent = (value, total) => {
  if (total && value && total > 0 && value > 0) {
    return (value / total) * 100
  }
  return 0
}

const PokerModalStatsComponent = memo(forwardRef((props: PokerModalStatsComponentProps, ref) => {
  const store = useStores()
  const table = store.PokerTables.activeTable
  const gameState = useGameState(table?.roomId)
  const {
    username,
    userStats,
    profitLossData,
    isSeated,
    time,
    onHide,
    renderContent,
    loaderContainerRef,
    loaderRef,
    setModalOpen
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
  const mainContainerRef = useRef<View>(null)

  const detail = 'No game results available yet'
  const detailMyStats = 'Your session statistics will be avaialble after your first hand'

  useImperativeHandle(ref, () => ({
    show: gameStatsModalRef.current.show,
    hide: gameStatsModalRef.current.hide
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
        <Text style={[styles.ContentListRightItemText, isSelf ? styles.ContentTextForMe : (!isProfit && styles.ContentListRightItemTextRed)]}>{(isProfit) ? '+' : ''}{store.PokerTables.getFormattedBalance(item.profit, gameState.state?.gameBigBlind)}</Text>
      </View>
    )
  }

  const totalDown = showDown + noShowDown

  const onModalHide = useRef(() => {
    store.PokerTables.setShowGameStats(false)
    onHide()
  }).current

  // console.log('PokerModalGameTableStats Render')

  // const onLayout = () => {
  //   mainContainerRef.current &&
  //   mainContainerRef.current.measure(() => {
  //     loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
  //     loaderRef.current.setNativeProps({ animating: false })
  //   })
  // }

  return (
    <SwipeModal
      ref={gameStatsModalRef}
      tag={'PokerModalGameTableStats'}
      onBackdropPress={() => { store.PokerTables.setShowGameStats(false) }}
      onModalHide={onModalHide}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      contentContainerStyle={styles.Container}
      animatedContainerStyle={styles.Container}
      lazy={true}
      onModalShow={setModalOpen}
      renderContent={renderContent}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
    >
      <View ref={mainContainerRef} style={styles.StatsContainer}>
        <View style={styles.GameResultContainer}>
          <View style={styles.HeaderContainer}>
            {/* <CustomImage style={styles.StatsIcon} source={stats} /> */}
            <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
            <Text style={styles.HeaderText}>Game Results</Text>
          </View>
          <Text style={styles.AntiBankingTimeText}>Anti Banking Time: {time} mins</Text>
          <View style={[styles.ListHeaderContainer, styles.PV8]}>
            <Text style={styles.ListHeaderTextLeft}>Player</Text>
            <Text style={styles.ListHeaderTextRight}>Buy-in</Text>
            <Text style={[styles.ListHeaderTextRight, styles.MR30]}>Winnings</Text>
          </View>
          <View style={styles.StatsContainer}>
            <FlatList
              style={styles.FlatList}
              data={profitLossData}
              renderItem={renderListItem}
              keyExtractor={item => item.username}
              getItemLayout={getItemLayout}
              ListEmptyComponent={
                <GenericErrorLottie
                  detail={translate(`emptyStateMessages.noGameResultsAvailable`)}
                  // lottieSource={NoItemsLottie}
                  isLottie={false}
                  isImage={false}
                />
              }
              ItemSeparatorComponent={() => <View style={styles.FlatListSeparator} /> }
            />
            <Text style={styles.HelperText}>Stats only for current seated players</Text>
          </View>
        </View>

        <View style={{ height: 340 }}>
          <Text style={[styles.HeaderText, styles.MV10]}>My Session Stats</Text>
          <View style={styles.ListHeaderContainer}>
            <Text style={styles.ListHeaderTextCenter}>Flops Seen</Text>
            <Text style={styles.ListHeaderTextCenter}>Hands Won</Text>
          </View>
          {
            isSeated
              ? (
                <>
                  <View>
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
              : <GenericErrorLottie
                detail={translate(`emptyStateMessages.noSessionStatsAvailable`)}
                // lottieSource={NoItemsLottie}
                isLottie={false}
                isImage={false}
              />
          }
        </View>
      </View>

    </SwipeModal>
  )
}))

export const PokerModalStats: Component<PokerModalStatsProps> = observer((props) => {

  const store = useStores()

  const isVisible = store.PokerTables.showGameStats.isVisible

  const [data, setData] = useState({ loaded: false, userProfitLossList: [], gameStats: { }, gameAntiBankingTime: 0, userSeated: false, roomId: null })

  const gameStatsModalRef = useRef(null)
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

  const getData = useRef(async () => {

    const table = store.PokerTables.activeTable
    const gameState = useGameState(table.roomId)
    const { gameAntiBankingTime } = gameState.state

    const userProfitLossList = await table.c.getProfitLossDetails()

    let gameStatsData = { gameStats: { } }
    if (table.userSeated) {
      const data = await table.c.getUserStatistics()
      if (data.success) {
        gameStatsData = data
      }
    }

    setData({ loaded: true, userProfitLossList, gameStats: gameStatsData?.gameStats ?? { }, gameAntiBankingTime, userSeated: table.userSeated, roomId: table.roomId })

    if (isModalOpen.current) {
      loaderHide()
    }
    isDataReceived.current = true
  }).current

  const onHide = () => {
    setData({ loaded: false, userProfitLossList: [], gameStats: { }, gameAntiBankingTime: 0, userSeated: false, roomId: null })
    loaderHide()
  }

  const showModal = () => {
    loaderShow()
    gameStatsModalRef.current && gameStatsModalRef.current.show()
  }

  const hideModal = () => {
    gameStatsModalRef.current && gameStatsModalRef.current.hide()
    loaderHide()
  }

  useEffect(() => {
    (async () => {
      if (store.PokerTables.activeTable && store.PokerTables.activeTable.connected && isVisible) {
        getData()
        showModal()
      } else {
        hideModal()
      }
    })()
  }, [isVisible])

  // console.log('PokerModalStats Wrapper Render')

  return (
    <PokerModalStatsComponent
      ref={gameStatsModalRef}
      username={store.AuthDetails.userNickname}
      userStats={data.gameStats}
      profitLossData={data.userProfitLossList}
      isSeated={data.userSeated}
      time={data.gameAntiBankingTime}
      renderContent={data.loaded}
      onHide={onHide}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      setModalOpen={setModalOpen}
    />
  )
})
