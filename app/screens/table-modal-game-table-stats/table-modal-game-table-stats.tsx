import React, { FunctionComponent as Component, memo, useEffect } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './table-modal-game-table-stats.styles'
import { observer } from 'mobx-react-lite'
import Modal from 'react-native-modal'
import { colors } from '@theme'
import Svg, { Circle } from 'react-native-svg'
import { ModalGameTableStatsProps } from './table-modal-game-table-stats.props'
import { useStores } from '@models'
import { Device } from '@utils'

const stats = require('./assets/stats.png')

const circleRadius = 10
const pointsToPercentRatio = (2 * Math.PI * circleRadius) / 100

export const TableModalGameTableStats: Component<ModalGameTableStatsProps> = memo(
  observer(props => {
    const store = useStores()
    const userName = store.UserInfoStore.userNickname
    const table = store.GameTables.get(props.tableId)
    const userStats = table && table.userGameStatisticsDetails
    const profitLossData = table && table.userProfitList

    useEffect(() => {
      ;(async () => {
        if (table && props.visible) {
          await table.getProfitLossDetails()
          await table.getUserStatistics()
        }
      })()
    }, [props.visible])

    const flopSB = userStats && userStats.flopSeenOnSB
    const flopBB = userStats && userStats.flopSeenOnBB
    const othersFlop = userStats && userStats.flopSeenOther
    const totalFlop = flopSB + flopBB + othersFlop || 0
    const showDown = userStats && userStats.showDown
    const noShowDown = userStats && userStats.noShowDown
    const handsPlayed = userStats && userStats.numberOfPlayedHands
    const totalShowDown = showDown + noShowDown || 0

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
      <Modal
        backdropColor={colors.palette.black99}
        useNativeDriver={false}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['right']}
        scrollOffset={10}
        propagateSwipe
        hideModalContentWhileAnimating={true}
        onSwipeComplete={() => {
          props.toggleModal(false)
        }}
        animationIn={'slideInRight'}
        animationOut={'slideOutRight'}
        onBackdropPress={() => {
          props.toggleModal(false)
        }}
        style={styles.Container}
      >
        <SafeAreaView style={styles.BgContainer} edges={Device.isIOS ? ['top'] : []}>
          <View>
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
          <View style={styles.StatsContainer}>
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
                <Svg width="100%" height="100%" viewBox="0 0 42 20">
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    strokeWidth="1.5"
                    stroke={totalFlop > 0 ? colors.palette.red4E : colors.palette.black46}
                  />
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke={totalFlop > 0 ? colors.palette.orange43 : colors.palette.black46}
                    strokeWidth="1.5"
                    strokeDasharray={`${20 * pointsToPercentRatio} ${80 * pointsToPercentRatio}`}
                    strokeDashoffset={`${25 * pointsToPercentRatio}`}
                  />
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke={totalFlop > 0 ? colors.palette.green8B : colors.palette.black46}
                    strokeWidth="1.5"
                    strokeDasharray={`${30 * pointsToPercentRatio} ${70 * pointsToPercentRatio}`}
                    strokeDashoffset={`${6 * pointsToPercentRatio}`}
                  />
                </Svg>

                <View style={styles.Gauge}>
                  <Text style={styles.GaugeText}>{totalFlop || '-'}</Text>
                </View>
              </View>
              <View style={styles.SVG}>
                <Svg width="100%" height="100%" viewBox="0 0 42 20">
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke={totalShowDown > 0 ? colors.palette.orange43 : colors.palette.black46}
                    strokeWidth="1.5"
                  />
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke={totalShowDown > 0 ? colors.palette.green8B : colors.palette.black46}
                    strokeWidth="1.5"
                    strokeDasharray={`${30 * pointsToPercentRatio} ${70 * pointsToPercentRatio}`}
                    strokeDashoffset={`${25 * pointsToPercentRatio}`}
                  />
                </Svg>

                <View style={styles.Gauge}>
                  <Text style={styles.GaugeText}>{totalShowDown || '-'}</Text>
                </View>
              </View>
            </View>

            <View style={styles.CheckBox}>
              <View style={styles.mr10}>
                <View style={styles.SB}>
                  <View style={styles.ContentSB} />
                  <Text style={styles.PieChartDiscriptionText}>On SB : {flopSB || '-'}</Text>
                </View>
                <View style={styles.SB}>
                  <View style={styles.ContentBB} />
                  <Text style={styles.PieChartDiscriptionText}>On BB : {flopBB || '-'}</Text>
                </View>
                <View style={styles.SB}>
                  <View style={styles.ContentOthers} />
                  <Text style={styles.PieChartDiscriptionText}>Others : {othersFlop || '-'}</Text>
                </View>
              </View>
              <View style={styles.mr10_}>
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
              <Text style={styles.HandsPlayedText}>Hands Played : {handsPlayed || '-'}</Text>
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    )
  }),
)
