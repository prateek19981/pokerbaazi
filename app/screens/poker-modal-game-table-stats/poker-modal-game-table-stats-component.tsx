import React, {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native'
import { styles } from './poker-modal-game-table-stats.styles'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { useStores } from '@models'
import { PieChart, SwipeModal } from '@components'
import { convertNumberToCommasKLC } from '@utils'

const stats = require('./assets/stats.png')

const getPercent = (value, total) => {
  if (total && value && total > 0 && value > 0) {
    return (value / total) * 100
  }
  return 0
}
interface PokerModalGameTableStatsComponentProps{
  userName: string
  isSeated: boolean
  userStats: any
  profitLossData: any
  time: string
}

export const PokerModalGameTableStatsComponent = memo(forwardRef((props: PokerModalGameTableStatsComponentProps, ref) => {
  const store = useStores()
  const {
    userName,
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
    totalBuyin = null,
    wonHands = 0,
  } = userStats || {}

  const gameStatsModalRef = useRef(null)
  const loaderRef = useRef<View>(null)
  const contentRef = useRef<View>(null)

  const toggleLoader = useRef((show: boolean) => {
    if (show) {
      loaderRef.current && loaderRef.current.setNativeProps({ opacity: 1, pointerEvents: 'box-none' })
      contentRef.current && contentRef.current.setNativeProps({ opacity: 0, pointerEvents: 'none' })
    } else {
      contentRef.current && contentRef.current.setNativeProps({ opacity: 1, pointerEvents: 'box-none' })
      loaderRef.current && loaderRef.current.setNativeProps({ opacity: 0, pointerEvents: 'none' })
    }
  }).current

  useImperativeHandle(ref, () => ({
    show: gameStatsModalRef.current.show,
    hide: gameStatsModalRef.current.hide,
    toggleLoader
  }))

  const _renderListItem = ({ item }) => {
    return (
      <View style={styles.ContentListItem}>
        <View style={styles.ContentItem}>
          {item.userName === userName ? (
            <Text style={[styles.ContentListItemText, styles.ContentTextForMe]}>{item.userName}</Text>
          ) : (
            <Text style={styles.ContentListItemText}>{item.userName}</Text>
          )}
        </View>
        <View style={styles.ContentBuyin}>
          {item.userName === userName ? (
            <Text style={[styles.ContentListCenterItemText, styles.ContentTextForMe]}>{convertNumberToCommasKLC(item.buyIn, true, false, true)}</Text>
          ) : (
            <Text style={styles.ContentListCenterItemText}>{convertNumberToCommasKLC(item.buyIn, true, false, true)}</Text>
          )}
        </View>
        <View style={styles.ContentBuyin}>
          {item.userName === userName ? (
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
  return (
    <SwipeModal
      ref={gameStatsModalRef}
      tag={'PokerModalGameTableStats'}
      onBackdropPress={() => { store.PokerModals.setShowGameStats({ isVisible: false }) }}
      onModalHide={() => { store.PokerModals.setShowGameStats({ isVisible: false }) }}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      contentContainerStyle={styles.Container}
      animatedContainerStyle={styles.Container}
    >
      {/* {console.log('PokerModalGameTableStats Render')} */}
      <View style={styles.BgContainer}>
        <View ref = {loaderRef} style={[styles.Container, styles.LoaderContainer]}>
          <ActivityIndicator size="large"/>
        </View>
        <View ref = {contentRef} style = {styles.StatsContainer}>
          <View style={styles.GameResultContainer}>
            <View style={styles.HeaderContainer}>
              <Image style={styles.TopButtonIcon} source={stats} />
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
              <FlatList
                style={styles.FlatList}
                data={profitLossData}
                renderItem={_renderListItem}
                overScrollMode={'never'}
                bounces={true}
                keyExtractor={item => item.userName}
                ListEmptyComponent={() => (
                  <Text style={styles.EmptyGameResultLabel}> No statistics available</Text>
                )}
                ItemSeparatorComponent={() => {
                  return <View style={styles.FlatListSeparator} />
                }}
              />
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
                  ? (<>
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
                          gaugeText={flopSeen || '-'}
                          segmentColors={[colors.palette.green8B, colors.palette.orange43, colors.palette.red4E]}
                          gaugeTextStyle={styles.GaugeText}
                        />
                      </View>
                      <View style={styles.SVG}>
                        <PieChart
                          radius={35}
                          strokeWidth={5}
                          segmentPercents={[getPercent(showDown, wonHands), getPercent(noShowDown, wonHands)]}
                          gaugeText={wonHands || '-'}
                          segmentColors={[colors.palette.orange43, colors.palette.green8B]}
                          gaugeTextStyle={styles.GaugeText}
                        />
                      </View>
                    </View>

                    <View style={styles.CheckBox}>
                      <View style={styles.FlopSeenInfoContainer}>
                        <View style={styles.SB}>
                          <View style={styles.ContentSB}/>
                          <Text style={styles.PieChartDiscriptionText}>On SB : {flopSeenOnBB || '-'}</Text>
                        </View>
                        <View style={styles.SB}>
                          <View style={styles.ContentBB}/>
                          <Text style={styles.PieChartDiscriptionText}>On BB : {flopSeenOnSB || '-'}</Text>
                        </View>
                        <View style={styles.SB}>
                          <View style={styles.ContentOthers}/>
                          <Text style={styles.PieChartDiscriptionText}>Others : {flopSeenOther || '-'}</Text>
                        </View>
                      </View>
                      <View style={styles.HandsWonInfoContainer}>
                        <View style={styles.SB}>
                          <View style={styles.ContentSB}/>
                          <Text style={styles.PieChartDiscriptionText}>Showdown : {showDown || '-'}</Text>
                        </View>
                        <View style={styles.SB}>
                          <View style={styles.ContentBB}/>
                          <Text style={styles.PieChartDiscriptionText}>No Showdown : {noShowDown || '-'}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.HandsPlayed}>
                      <Text style={styles.HandsPlayedText}>Hands Played : {numberOfPlayedHands || '-'}</Text>
                    </View>
                  </>) : <Text style={styles.NoDataText}>No session data available...</Text>
              }
            </View>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}))
