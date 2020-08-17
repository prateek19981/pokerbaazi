import React, { FunctionComponent as Component, memo } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { styles } from './table-modal-game-table-stats.styles'
import { observer, useObserver } from 'mobx-react-lite'
import data from './data/data.json'
import Modal from 'react-native-modal'
import { colors } from '@theme'
import Svg, { Circle } from 'react-native-svg'
import { ModalGameTableStatsProps } from './table-modal-game-table-stats.props'

const stats = require('./assets/stats.png')

const circleRadius = 10
const pointsToPercentRatio = 2 * Math.PI * circleRadius / 100
// @ts-ignore
export const TableModalGameTableStats: Component<ModalGameTableStatsProps> = memo(
  observer(props => {
    const _renderListItem = ({ item }) => {
      return (
        <View style={styles.ContentListItem}>
          <View style={styles.ContentItem}>
            {item.isMe ? (
              <Text style={[styles.ContentListItemText, styles.ContentTextForMe]}>{item.player}</Text>
            ) : (
              <Text style={styles.ContentListItemText}>{item.player}</Text>
            )}
          </View>
          <View style={styles.ContentBuyin}>
            {item.isMe ? (
              <Text style={[styles.ContentListCenterItemText, styles.ContentTextForMe]}>{item.buyIn}</Text>
            ) : (
              <Text style={styles.ContentListCenterItemText}>{item.buyIn}</Text>
            )}
          </View>
          <View style={styles.ContentBuyin}>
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
        style={styles.Container}
      >
        <View style={styles.BgContainer}>
          <View>
            <View style={styles.HeaderContainer}>
              <Image style={styles.TopButtonIcon} source={stats}/>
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
                data={data}
                renderItem={_renderListItem}
                overScrollMode={'never'}
                bounces={false}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => {
                  return <View style={styles.FlatListSeparator}/>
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
            <View
              style={styles.Session}
            >
              <View style={styles.SVG}>
                <Svg width="100%" height="100%" viewBox="0 0 42 20">
                  <Circle cx="21" cy="10" r={`${circleRadius}`} strokeWidth="1.5" stroke={colors.palette.red4E}/>
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke={colors.palette.orange43}
                    strokeWidth="1.5"
                    strokeDasharray={`${20 * pointsToPercentRatio} ${80 * pointsToPercentRatio}`}
                    strokeDashoffset={`${25 * pointsToPercentRatio}`}
                  />
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke={colors.palette.green8B}
                    strokeWidth="1.5"
                    strokeDasharray={`${30 * pointsToPercentRatio} ${70 * pointsToPercentRatio}`}
                    strokeDashoffset={`${6 * pointsToPercentRatio}`}
                  />
                </Svg>

                <View style={styles.Gauge}>
                  <Text style={styles.GaugeText}>60</Text>
                </View>
              </View>
              <View style={styles.SVG}>
                <Svg width="100%" height="100%" viewBox="0 0 42 20">
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke={colors.palette.orange43}
                    strokeWidth="1.5"
                  />
                  <Circle
                    cx="21"
                    cy="10"
                    r={`${circleRadius}`}
                    fill="transparent"
                    stroke={colors.palette.green8B}
                    strokeWidth="1.5"
                    strokeDasharray={`${30 * pointsToPercentRatio} ${70 * pointsToPercentRatio}`}
                    strokeDashoffset={`${25 * pointsToPercentRatio}`}
                  />
                </Svg>

                <View style={styles.Gauge}>
                  <Text style={styles.GaugeText}>30</Text>
                </View>
              </View>

              {/* <View> */}
              {/* <VictoryPie */}
              {/* data={[ */}
              {/* { x: 1, y: '50%', label: '' }, */}
              {/* { x: 2, y: '50%', label: '' }, */}
              {/* ]} */}
              {/* colorScale={[colors.palette.green8B, colors.palette.orange43]} */}
              {/* width={68 * 2} */}
              {/* height={68 * 2} */}
              {/* innerRadius={30} */}
              {/* /> */}
              {/* <View style={styles.Gauge}> */}
              {/* <Text style={styles.GaugeText}>30</Text> */}
              {/* </View> */}
              {/* </View> */}
            </View>
            <View
              style={styles.CheckBox}
            >
              <View style={styles.mr10}>
                <View style={styles.SB}>
                  <View style={styles.ContentSB}/>
                  <Text style={styles.PieChartDiscriptionText}>On SB : 1</Text>
                </View>
                <View style={styles.SB}>
                  <View style={styles.ContentBB}/>
                  <Text style={styles.PieChartDiscriptionText}>On BB : 4</Text>
                </View>
                <View style={styles.SB}>
                  <View style={styles.ContentOthers}/>
                  <Text style={styles.PieChartDiscriptionText}>Others : 5</Text>
                </View>
              </View>
              <View style={styles.mr10_}>
                <View style={styles.SB}>
                  <View style={styles.ContentSB}/>
                  <Text style={styles.PieChartDiscriptionText}>Showdown : 1</Text>
                </View>
                <View style={styles.SB}>
                  <View style={styles.ContentBB}/>
                  <Text style={styles.PieChartDiscriptionText}>No Showdown : 1</Text>
                </View>
              </View>
            </View>
            <View style={styles.HandsPlayed}>
              <Text style={styles.HandsPlayedText}>Hands Played : 2</Text>
            </View>
          </View>
        </View>
      </Modal>
    ))
  }),
)
