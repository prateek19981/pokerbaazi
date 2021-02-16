import React, { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { styles } from './poker-modal-game-table-stats.styles'
import { colors } from '@theme'
import { useStores } from '@models'
import { PieChart, SwipeModal } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { FlatList } from 'react-native-gesture-handler'
import { CustomImage } from '../../components/custom-image/custom-image'

const stats = images['image_stats']
const ITEM_HEIGHT = 40

const getPercent = (value, total) => {
  if (total && value && total > 0 && value > 0) {
    return (value / total) * 100
  }
  return 0
}

interface PokerModalGameTableStatsComponentProps{
  username: string
  isSeated: boolean
  userStats: any
  profitLossData: any
  time: number
}

export const PokerModalGameTableStatsComponent = memo(forwardRef((props: PokerModalGameTableStatsComponentProps, ref) => {
  const store = useStores()
  const {
    username,
    userStats,
    profitLossData,
    isSeated,
    time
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

  const toggleLoader = useRef((loaderType: string, show: boolean) => {
    const loaderRef = loaderType === 'game' ? gameloaderRef : sessionloaderRef
    const contentRef = loaderType === 'game' ? gameContentRef : sessionContentRef

    if (show) {
      loaderRef.current && loaderRef.current.setNativeProps({ animating: true })
      contentRef.current && contentRef.current.setNativeProps({ display: 'none' })
    } else {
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
  }).current

  return (
    <SwipeModal
      ref={gameStatsModalRef}
      tag={'PokerModalGameTableStats'}
      onBackdropPress={onModalHide}
      onModalHide={onModalHide}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      contentContainerStyle={styles.Container}
      animatedContainerStyle={styles.Container}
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
