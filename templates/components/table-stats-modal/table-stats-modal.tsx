import React, { FunctionComponent as Component, memo } from 'react'
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native'
import { tableStatsModalStyles as styles } from './table-stats-modal.styles'
import { observer, useObserver } from 'mobx-react-lite'
import data from './data/data.json'
import Pie from 'react-native-pie'
import { colors } from "../../../app/theme"
import { props } from 'ramda'
import Modal from 'react-native-modal'
export interface TableStatsModalProps {
  visible: boolean
  toggleModal: () => void
}

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const TableStatsModal: Component<TableStatsModalProps> = memo(
  observer(props => {
    // Note: if you want your componeobservernt to refresh when data is updated in the store,
    // wrap this component in `` like so:
    // `export const GameTableStatsPopup = observer(function GameTableStatsPopup { ... })`

    // Enable this line to retrieve data from the rootStore (or other store)
    // const rootStore = useStores()
    // or
    // const { otherStore, userStore } = useStores()
    const _renderListItem = ({ item }) => {
      return (
        <View style={styles.ContentListItem}>
          <View style={{ flex: 1, marginVertical: 5, width: '50%' }}>
            {item.isMe ? (
              <Text style={[styles.ContentListItemText, styles.ContentTextForMe]}>
                {item.player}
              </Text>
            ) : (
              <Text style={styles.ContentListItemText}>{item.player}</Text>
            )}
          </View>
          <View style={{ flex: 1, marginVertical: 5, width: '25%' }}>
            {item.isMe ? (
              <Text style={[styles.ContentListCenterItemText, styles.ContentTextForMe]}>
                {item.buyIn}
              </Text>
            ) : (
              <Text style={styles.ContentListCenterItemText}>{item.buyIn}</Text>
            )}
          </View>
          <View style={{ flex: 1, marginVertical: 5, width: '25%' }}>
            {item.isMe ? (
              <Text style={[styles.ContentListRightItemText, styles.ContentTextForMe]}>
                {item.winnings}
              </Text>
            ) : (
              <Text style={styles.ContentListRightItemText}>{item.winnings}</Text>
            )}
          </View>
        </View>
      )
    }
    return useObserver(() => (
      <Modal
        backdropColor={colors.palette.black_99}
        useNativeDriver={false}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['right']}
        // swipeThreshold={100}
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
              <Image style={styles.topButtonIcon} source={require('./assets/stats.png')} />
              <Text style={styles.HeaderText}>Game Results</Text>
            </View>
            <View style={styles.AntiBankingTimeContainer}>
              <Text style={styles.AntiBankingTimeText}>Anti Banking Time: 20 mins</Text>
            </View>
            <View>
              <View style={styles.ListHeaderContainer}>
                <View
                  style={{ flex: 1, marginVertical: 5, width: '50%', justifyContent: 'flex-start' }}
                >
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
                  return <View style={{ width: '100%', height: 1, backgroundColor: colors.palette.black_45 }} />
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
                marginHorizontal: 50,
                marginVertical: 20,
              }}
            >
              <View>
                <Pie
                  radius={34}
                  innerRadius={30}
                  sections={[
                    {
                      percentage: 30,
                      color: colors.palette.green_8b,
                    },
                    {
                      percentage: 40,
                      color: colors.palette.orange_43,
                    },
                    {
                      percentage: 30,
                      color: colors.palette.red_4e,
                    },
                  ]}
                  backgroundColor={colors.palette.black}
                  dividerSize={0}
                  strokeCap={'butt'}
                />
                <View style={styles.gauge}>
                  <Text style={styles.gaugeText}>60</Text>
                </View>
              </View>

              <View>
                <Pie
                  radius={34}
                  innerRadius={30}
                  sections={[
                    {
                      percentage: 50,
                      color: colors.palette.green_8b,
                    },
                    {
                      percentage: 50,
                      color: colors.palette.orange_43,
                    },
                  ]}
                  backgroundColor={colors.palette.black}
                  dividerSize={0}
                  strokeCap={'butt'}
                />
                <View style={styles.gauge}>
                  <Text style={styles.gaugeText}>30</Text>
                </View>
              </View>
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
                  <View
                    style={{ width: 11, height: 11, backgroundColor: colors.palette.green_8b, marginRight: 5 }}
                  ></View>
                  <Text style={styles.PieChartDiscriptionText}>On SB : 1</Text>
                </View>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View
                    style={{ width: 11, height: 11, backgroundColor: colors.palette.orange_43, marginRight: 5 }}
                  ></View>
                  <Text style={styles.PieChartDiscriptionText}>On BB : 1</Text>
                </View>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View
                    style={{ width: 11, height: 11, backgroundColor: colors.palette.red_4e, marginRight: 5 }}
                  ></View>
                  <Text style={styles.PieChartDiscriptionText}>Others : 1</Text>
                </View>
              </View>
              <View style={{ marginRight: -10 }}>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View
                    style={{ width: 11, height: 11, backgroundColor: colors.palette.green_8b, marginRight: 5 }}
                  ></View>
                  <Text style={styles.PieChartDiscriptionText}>Showdown : 1</Text>
                </View>
                <View style={{ flexDirection: 'row', marginVertical: 7 }}>
                  <View
                    style={{ width: 11, height: 11, backgroundColor: colors.palette.orange_43, marginRight: 5 }}
                  ></View>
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
