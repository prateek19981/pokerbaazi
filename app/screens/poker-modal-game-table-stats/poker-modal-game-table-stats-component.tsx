import React, {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { styles } from './poker-modal-game-table-stats.styles'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { useStores } from '@models'
import { PieChart, SwipeModal } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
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
  const gameloaderContainerRef = useRef<View>(null)
  const gameloaderRef = useRef<View>(null)
  const gameContentRef = useRef<View>(null)
  const sessionloaderContainerRef = useRef<View>(null)
  const sessionloaderRef = useRef<View>(null)
  const sessionContentRef = useRef<View>(null)

  const toggleLoader = useRef((loaderType: string, show: boolean) => {
    const loaderContainerRef = loaderType === 'game' ? gameloaderContainerRef : sessionloaderContainerRef
    const loaderRef = loaderType === 'game' ? gameloaderRef : sessionloaderRef
    const contentRef = loaderType === 'game' ? gameContentRef : sessionContentRef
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
    return (
      <View style={styles.ContentListItem}>
        <View style={styles.ContentItem}>
          {item.username === username ? (
            <Text style={[styles.ContentListItemText, styles.ContentTextForMe]}>{item.username}</Text>
          ) : (
            <Text style={styles.ContentListItemText}>{item.username}</Text>
          )}
        </View>
        <View style={styles.ContentBuyin}>
          {item.username === username ? (
            <Text style={[styles.ContentListCenterItemText, styles.ContentTextForMe]}>{convertNumberToCommasKLC(item.buyIn, true, false, true)}</Text>
          ) : (
            <Text style={styles.ContentListCenterItemText}>{convertNumberToCommasKLC(item.buyIn, true, false, true)}</Text>
          )}
        </View>
        <View style={styles.ContentBuyin}>
          {item.username === username ? (
            <Text style={[styles.ContentListRightItemText, styles.ContentTextForMe]}>{(item.profit <= 0) ? '' : '+'}{convertNumberToCommasKLC(item.profit, true, false, true)}</Text>
          ) : (
            (item.profit <= 0) ? (
              <Text style={[styles.ContentListRightItemText, styles.ContentListRightItemTextRed]}>{convertNumberToCommasKLC(item.profit, true, false, true)}</Text>
            ) : (
              <Text style={styles.ContentListRightItemText}>+{convertNumberToCommasKLC(item.profit, true, false, true)}</Text>
            )
          )}
        </View>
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
      <View style={styles.BgContainer}>
        <View style={styles.StatsContainer}>
          <View style={styles.GameResultContainer}>
            <View style={styles.HeaderContainer}>
              <CustomImage style={styles.TopButtonIcon} source={stats} />
              <Text style={styles.HeaderText}>Game Results</Text>
            </View>
            <View style={styles.AntiBankingTimeContainer}>
              <Text style={styles.AntiBankingTimeText}>Anti Banking Time: {time} mins</Text>
            </View>
            <View style={styles.FlatListContainer}>
              <View style={styles.ListHeaderContainer}>
                <View style={styles.ContentPlayer}>
                  <Text style={styles.ListHeaderTextLeft}>Player</Text>
                </View>
                <View style={styles.PlayerBuyin}>
                  <Text style={styles.ListHeaderTextRight}>Buy-in</Text>
                </View>
                <View style={styles.PlayerBuyin}>
                  <Text style={styles.ListHeaderTextRight}>Winnings</Text>
                </View>
              </View>
              <View ref={gameloaderContainerRef} style={styles.LoaderContainer}>
                <ActivityIndicator ref={gameloaderRef} size="large"/>
              </View>
              <View ref={gameContentRef} style={styles.StatsContainer}>
                <FlatList
                  style={styles.FlatList}
                  data={profitLossData}
                  renderItem={renderListItem}
                  keyExtractor={item => item.username}
                  getItemLayout={getItemLayout}
                  ListEmptyComponent={() => (
                    <Text style={styles.EmptyGameResultLabel}> No statistics available</Text>
                  )}
                  ItemSeparatorComponent={() => {
                    return <View style={styles.FlatListSeparator} />
                  }}
                />
              </View>
            </View>
          </View>
          <View>
            <View style={styles.HeaderContainer}>
              <Text style={styles.HeaderText}>My Session Stats</Text>
            </View>
            <View>
              <View style={styles.ListHeaderContainer}>
                <View style={styles.ListHeader}>
                  <Text style={styles.ListHeaderTextCenter}>Flop Seen</Text>
                </View>
                <View style={styles.ListHeader}>
                  <Text style={styles.ListHeaderTextCenter}>Hands Won</Text>
                </View>
              </View>
            </View>

            <View style={styles.PlayerStatsContainer}>
              {
                isSeated
                  ? (
                    <>
                      <View ref={sessionloaderContainerRef} style={styles.LoaderContainer}>
                        <ActivityIndicator ref={sessionloaderRef} size="large"/>
                      </View>
                      <View ref={sessionContentRef}>
                        <View style={styles.Session}>
                          <View style={styles.SVG}>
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
                          </View>
                          <View style={styles.SVG}>
                            <PieChart
                              radius={35}
                              strokeWidth={5}
                              segmentPercents={[getPercent(showDown, totalDown), getPercent(noShowDown, totalDown)]}
                              gaugeText={totalDown ?? '-'}
                              segmentColors={[colors.palette.green8B, colors.palette.orange43]}
                              gaugeTextStyle={styles.GaugeText}
                            />
                          </View>
                        </View>

                        <View style={styles.CheckBox}>
                          <View style={styles.FlopSeenInfoContainer}>
                            <View style={styles.SB}>
                              <View style={styles.ContentSB}/>
                              <Text style={styles.PieChartDiscriptionText}>On SB : {flopSeenOnSB ?? '-'}</Text>
                            </View>
                            <View style={styles.SB}>
                              <View style={styles.ContentBB}/>
                              <Text style={styles.PieChartDiscriptionText}>On BB : {flopSeenOnBB ?? '-'}</Text>
                            </View>
                            <View style={styles.SB}>
                              <View style={styles.ContentOthers}/>
                              <Text style={styles.PieChartDiscriptionText}>Others : {flopSeenOther ?? '-'}</Text>
                            </View>
                          </View>
                          <View style={styles.HandsWonInfoContainer}>
                            <View style={styles.SB}>
                              <View style={styles.ContentSB}/>
                              <Text style={styles.PieChartDiscriptionText}>Showdown : {showDown ?? '-'}</Text>
                            </View>
                            <View style={styles.SB}>
                              <View style={styles.ContentBB}/>
                              <Text style={styles.PieChartDiscriptionText}>No Showdown : {noShowDown ?? '-'}</Text>
                            </View>
                          </View>
                        </View>
                        <View style={styles.HandsPlayed}>
                          <Text style={styles.HandsPlayedText}>Hands Played : {numberOfPlayedHands ?? '-'}</Text>
                        </View>
                      </View></>) : <Text style={styles.NoDataText}>No session data available...</Text>
              }
            </View>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}))
