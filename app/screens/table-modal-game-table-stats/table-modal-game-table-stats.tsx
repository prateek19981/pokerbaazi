import React, { FunctionComponent as Component, memo, useEffect } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './table-modal-game-table-stats.styles'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import Svg, { Circle } from 'react-native-svg'
import { ModalGameTableStatsProps } from './table-modal-game-table-stats.props'
import { useStores } from '@models'
import { Device } from '@utils'
import { prop } from 'ramda'
import { PieChart, SwipeModal } from '@components'

const stats = require('./assets/stats.png')

const getPercent = (value, total) => {
  if (total && value && total > 0 && value > 0) {
    return (value / total) * 100
  }
  return 0
}
export const TableModalGameTableStats: Component<ModalGameTableStatsProps> = memo(
  observer(props => {
    const { visible, tableId, onCloseModal } = props
    const store = useStores()
    const userName = store.UserInfoStore.userNickname
    const table = store.GameTables.get(tableId)
    const userStats = table && table.userGameStatisticsDetails
    const profitLossData = table && table.userProfitList

    useEffect(() => {
      (async () => {
        if (table && visible) {
          await table.getProfitLossDetails()
          if (table && table.isSeated) await table.getUserStatistics()
        }
      })()
    }, [visible])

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
              <Text style={[styles.ContentListCenterItemText, styles.ContentTextForMe]}>{item.buyIn}</Text>
            ) : (
              <Text style={styles.ContentListCenterItemText}>{item.buyIn}</Text>
            )}
          </View>
          <View style={styles.ContentBuyin}>
            {item.userName === userName ? (
              <Text style={[styles.ContentListRightItemText, styles.ContentTextForMe]}>{item.profit}</Text>
            ) : (
              <Text style={styles.ContentListRightItemText}>{item.profit}</Text>
            )}
          </View>
        </View>
      )
    }

    return (
      <SwipeModal
        isVisible={visible}
        onBackdropPress={visible && onCloseModal}
        onModalHide={visible && onCloseModal}
        showHeader={false}
        horizontal={true}
        contentContainerStyle={styles.Container}
        animatedContainerStyle={styles.Container}
      >
        <View style={styles.BgContainer}>
          <View style={styles.GameResultContainer}>
            <View style={styles.HeaderContainer}>
              <Image style={styles.TopButtonIcon} source={stats} />
              <Text style={styles.HeaderText}>Game Results</Text>
            </View>
            <View style={styles.AntiBankingTimeContainer}>
              <Text style={styles.AntiBankingTimeText}>Anti Banking Time: 20 mins</Text>
            </View>
            <View>
              <View style={styles.ListHeaderContainer}>
                <View style={styles.ContentPlayer}>
                  <Text style={styles.ListHeaderTextLeft}>Player</Text>
                </View>
                <View style={styles.PlayerBuyin}>
                  <Text style={styles.ListHeaderTextRight}>Buy-in</Text>
                </View>
                <View style={styles.PlayerBuyin}>
                  <Text style={styles.ListHeaderTextRight}>Winning</Text>
                </View>
              </View>
              <FlatList
                style={styles.FlatList}
                data={profitLossData}
                renderItem={_renderListItem}
                overScrollMode={'never'}
                bounces={false}
                keyExtractor={item => item.userName}
                ListEmptyComponent={() => (
                  <Text style={styles.EmptyGameResultLabel}> No user profit listing available.</Text>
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
                  <Text style={styles.HeaderText}>Flop Seen</Text>
                </View>
                <View style={styles.ListHeader}>
                  <Text style={styles.HeaderText}>Hands Won</Text>
                </View>
              </View>
            </View>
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
                  <View style={styles.ContentSB} />
                  <Text style={styles.PieChartDiscriptionText}>On SB : {flopSeenOnBB || '-'}</Text>
                </View>
                <View style={styles.SB}>
                  <View style={styles.ContentBB} />
                  <Text style={styles.PieChartDiscriptionText}>On BB : {flopSeenOnSB || '-'}</Text>
                </View>
                <View style={styles.SB}>
                  <View style={styles.ContentOthers} />
                  <Text style={styles.PieChartDiscriptionText}>Others : {flopSeenOther || '-'}</Text>
                </View>
              </View>
              <View style={styles.HandsWonInfoContainer}>
                <View style={styles.SB}>
                  <View style={styles.ContentSB} />
                  <Text style={styles.PieChartDiscriptionText}>Showdown : {showDown || '-'}</Text>
                </View>
                <View style={styles.SB}>
                  <View style={styles.ContentBB} />
                  <Text style={styles.PieChartDiscriptionText}>No Showdown : {noShowDown || '-'}</Text>
                </View>
              </View>
            </View>
            <View style={styles.HandsPlayed}>
              <Text style={styles.HandsPlayedText}>Hands Played : {numberOfPlayedHands || '-'}</Text>
            </View>
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
