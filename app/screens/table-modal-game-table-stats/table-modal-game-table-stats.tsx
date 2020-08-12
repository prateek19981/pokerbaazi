import React, { FunctionComponent as Component, memo } from 'react'
import { View, Text, FlatList, Image } from 'react-native'
import { styles } from './table-modal-game-table-stats.styles'
import { observer, useObserver } from 'mobx-react-lite'
import data from './data/data.json'
import Modal from 'react-native-modal'
import { colors } from '../../theme'
import Svg, { Circle } from 'react-native-svg'

const stats = require('./assets/stats.png')

export interface ModalGameTableStatsProps {
  visible: boolean
  toggleModal: () => void
}
const circleRadius = 10
const pointsToPercentRatio = 2 * Math.PI * circleRadius / 100
// @ts-ignore
export const TableModalGameTableStats: Component<ModalGameTableStatsProps> = memo(
  observer(props => {
    const _renderListItem = ({ item }) => {
      return (
        <View style={styles.ContentListItem}>
          <View style={{ flex: 1, marginVertical: 5, width: '50%' }}>
            {item.isMe ? (
              <Text style={[styles.ContentListItemText, styles.ContentTextForMe]}>{item.player}</Text>
            ) : (
              <Text style={styles.ContentListItemText}>{item.player}</Text>
            )}
          </View>
          <View style={{ flex: 1, marginVertical: 5, width: '25%' }}>
            {item.isMe ? (
              <Text style={[styles.ContentListCenterItemText, styles.ContentTextForMe]}>{item.buyIn}</Text>
            ) : (
              <Text style={styles.ContentListCenterItemText}>{item.buyIn}</Text>
            )}
          </View>
          <View style={{ flex: 1, marginVertical: 5, width: '25%' }}>
            {item.isMe ? (
              <Text style={[styles.ContentListRightItemText, styles.ContentTextForMe]}>{item.winnings}</Text>
            ) : (
              <Text style={styles.ContentListRightItemText}>{item.winnings}</Text>
            )}
          </View>
        </View>
      )
    }
    return useObserver(() => (
      <Modal
        backdropColor={colors.palette.black99}
        useNativeDriver={false}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['right']}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        onSwipeComplete={() => {
          props.toggleModal()
        }}
        animationIn={'slideInRight'}
        animationOut={'slideOutRight'}
        onBackdropPress={() => {
          props.toggleModal()
        }}
        style={styles.Wrapper}
      >
        <View style={styles.BgContainer}>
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
                <View style={{ flex: 1, marginVertical: 5, width: '50%', justifyContent: 'flex-start' }}>
                  <Text style={styles.ListHeaderTextLeft}>Player</Text>
                </View>
                <View style={{ flex: 1, marginVertical: 5, width: '20%' }}>
                  <Text style={styles.ListHeaderTextRight}>Buy-in</Text>
                </View>
                <View style={{ flex: 1, marginVertical: 5, width: '20%' }}>
                  <Text style={styles.ListHeaderTextRight}>Winning</Text>
                </View>
              </View>
              <FlatList
                style={{ height: 200, marginVertical: 10 }}
                data={data}
                renderItem={_renderListItem}
                overScrollMode={'never'}
                bounces={false}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => {
                  return <View style={{ width: '100%', height: 1, backgroundColor: colors.palette.black45 }} />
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
                <View style={{ flex: 1, marginVertical: 5 }}>
                  <Text style={styles.HeaderText}>Flop Seen</Text>
                </View>
                <View style={{ flex: 1, marginVertical: 5 }}>
                  <Text style={styles.HeaderText}>Hands Won</Text>
                </View>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginHorizontal: 10,
                marginVertical: 5,
              }}
            >
              <View style={{ height: 140, width: 140 }}>
                <Svg width="100%" height="100%" viewBox="0 0 42 20">
                  <Circle cx="21" cy="10"  r={`${circleRadius}`} strokeWidth="1.5" stroke="#E5164E" />
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke="#F29443"
                    strokeWidth="1.5"
                    strokeDasharray={`${20 * pointsToPercentRatio} ${80 * pointsToPercentRatio}`}
                    strokeDashoffset={`${25 * pointsToPercentRatio}`}
                  />
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke="#11B88B"
                    strokeWidth="1.5"
                    strokeDasharray={`${30 * pointsToPercentRatio} ${70 * pointsToPercentRatio}`}
                    strokeDashoffset={`${6 * pointsToPercentRatio}`}
                  />
                </Svg>

                <View style={styles.Gauge}>
                  <Text style={styles.GaugeText}>60</Text>
                </View>
              </View>
              <View style={{ height: 140, width: 140 }}>
                <Svg width="100%" height="100%" viewBox="0 0 42 20">
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke="#F29443"
                    strokeWidth="1.5"
                  />
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke="#11B88B"
                    strokeWidth="1.5"
                    strokeDasharray={`${30 * pointsToPercentRatio} ${70 * pointsToPercentRatio}`}
                    strokeDashoffset={`${25 * pointsToPercentRatio}`}
                  />
                </Svg>

                <View style={styles.Gauge}>
                  <Text style={styles.GaugeText}>30</Text>
                </View>
              </View>

              {/*<View>*/}
              {/*  <VictoryPie*/}
              {/*    data={[*/}
              {/*      { x: 1, y: '50%', label: '' },*/}
              {/*      { x: 2, y: '50%', label: '' },*/}
              {/*    ]}*/}
              {/*    colorScale={[colors.palette.green8B, colors.palette.orange43]}*/}
              {/*    width={68 * 2}*/}
              {/*    height={68 * 2}*/}
              {/*    innerRadius={30}*/}
              {/*  />*/}
              {/*  <View style={styles.Gauge}>*/}
              {/*    <Text style={styles.GaugeText}>30</Text>*/}
              {/*  </View>*/}
              {/*</View>*/}
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginHorizontal: 40,
              }}
            >
              <View style={{ marginLeft: 10 }}>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View style={{ width: 11, height: 11, backgroundColor: colors.palette.green8B, marginRight: 5 }} />
                  <Text style={styles.PieChartDiscriptionText}>On SB : 1</Text>
                </View>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View style={{ width: 11, height: 11, backgroundColor: colors.palette.orange43, marginRight: 5 }} />
                  <Text style={styles.PieChartDiscriptionText}>On BB : 4</Text>
                </View>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View style={{ width: 11, height: 11, backgroundColor: colors.palette.red4E, marginRight: 5 }} />
                  <Text style={styles.PieChartDiscriptionText}>Others : 5</Text>
                </View>
              </View>
              <View style={{ marginRight: -10 }}>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View style={{ width: 11, height: 11, backgroundColor: colors.palette.green8B, marginRight: 5 }} />
                  <Text style={styles.PieChartDiscriptionText}>Showdown : 1</Text>
                </View>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View style={{ width: 11, height: 11, backgroundColor: colors.palette.orange43, marginRight: 5 }} />
                  <Text style={styles.PieChartDiscriptionText}>No Showdown : 1</Text>
                </View>
              </View>
            </View>
            <View style={{ marginBottom: 30, marginTop: 20, marginLeft: 40 }}>
              <Text style={styles.HandsPlayedText}>Hands Played : 2</Text>
            </View>
          </View>
        </View>
      </Modal>
    ))
  }),
)
