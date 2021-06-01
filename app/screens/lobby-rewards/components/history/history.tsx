import * as React from 'react'
import { View, Text, FlatList, ActivityIndicator, Animated, TouchableOpacity } from 'react-native'
import { observer, useObserver } from 'mobx-react-lite'
import { useCallback, useState, useRef } from 'react'
import { CardView } from '@components'
import { styles } from '../history/history.styles'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'
import { colors, Icon } from '@theme'
import FocusAwareStatusBar from '../focus-aware-status-bar/focus-aware-status.bar'

const ScreenID = 'RewardsHistory'
const ANIMATION_DURATION = 250

export interface HistoryProps {
}

// FIXME: Refactor this component
//  Do not supress errors instead of solving them.
//  Do not push unnecessary comments.

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = props => {
  const { filters = [], transactionTypeData } = props
  // selectedIndex
  const buttons = filters.map(() => ({
    // eslint-disable-next-line
    check: useState(false),
    // eslint-disable-next-line
    value: useState(new Animated.Value(0)),
  }))
  // eslint-disable-next-line
  const _filterButton = filters.map(() => useRef(null))
  return (
    <View style={styles.Row}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.blue04, colors.palette.white],
        })
        const backgroundColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.white, colors.palette.blue04],
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [
            colors.palette.blue04,
            buttons[index].check[1] && colors.palette.blue04,
          ],
        })
        const iconWidth = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [0, 12 + 4],
        })
        const iconOpacity = buttons[index].value[0]
        const iconScale = buttons[index].value[0]
        const iconContainerStyle = {
          width: iconWidth,
          opacity: iconOpacity,
          transform: [{ scale: iconScale }],
        }
        const handleFilterButtonPress = () => {
          /* if (!buttons[index].check[0]) {
            transactionTypeData.setSelectedIndex(ScreenID, index + 1)
          } else {
            transactionTypeData.setSelectedIndex(ScreenID, 0)
          } */
          buttons.map((item, i) => {
            if (i === index) {
              Animated.timing(buttons[index].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: buttons[index].check[0] ? 0 : 1,
              }).start()
              buttons[index].check[1](v => !v)
            } else {
              Animated.timing(buttons[i].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: 0,
              }).start()
              buttons[i].check[1](v => false)
            }
          })
        }
        return (
          <TouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            activeOpacity={0.75}
            ref={_filterButton[index]}
            onPress={() => {
              setTimeout(() => {
                handleFilterButtonPress()
              }, 0)
            }}
          >
            <Animated.View style={[styles.ButtonBackground, { backgroundColor }]}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</Animated.Text>
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

/**
 * Describe your component here
 */
export const History: React.FunctionComponent<HistoryProps> = (props) => {

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isScrollLoading, setIsScrollLoading] = useState(false)

  const renderItem = ({ item, index }) => {
    return (
      <CardView style={styles.HistoryContainer}>
        <View style={styles.TopContainer}>
          <View style={styles.HistoryHeader}>
            <Text style={styles.ReferenceText}>Ref No: 12113696100620111259</Text>
            <View style={styles.DateTimeHeader}>
              <Text style={styles.DateText}>13th May, 2020</Text>
              <Text style={styles.TimeHeaderText}>14:58:08</Text>
            </View>
          </View>
        </View>
        <View style={styles.HistoryBody}>
          <View style={styles.HistoryBodyContainer}>
            <Text style={styles.DescriptionText}>2,500</Text>
            <Text style={styles.DescriptionText}>AirPods Pro</Text>
          </View>
          <View style={styles.HistoryBodyContainer}>
            <Text style={styles.DateText}>The Summit 50 LAC GTD (RE)</Text>
          </View>
        </View>
      </CardView>
    )
  }

  const onRefresh = async () => {
    setIsRefreshing(true)
    setIsRefreshing(false)
  }
  const renderFooterListComponent = () => {
    return (
      isScrollLoading ? <View style={styles.FooterLoader}>
        <ActivityIndicator size='large' />
      </View> : null
    )
  }

  const onEndReached = async () => {
    /*
        if (totalRecords > notifications.length) {
          ref.offset = ref.offset + 1
    */
    setIsScrollLoading(true)
    // await fetchNotifications(ScreenID, ref.offset)
    setIsScrollLoading(false)
    // }
  }

  return (
    <View style={styles.BaseContainer}>
      <FocusAwareStatusBar barStyle="dark-content" />
      <View style={{ paddingHorizontal: 10, marginTop: 10 }}>
        <FilterButtons filters={['All', 'Store', 'Weekly Cashback', 'Tournaments']} />
      </View>
      <View style={styles.Container}>
        <FlatList
          keyExtractor={(item) => (String(item))}
          data={[1, 2, 3]}
          renderItem={renderItem}
          onRefresh={onRefresh}
          refreshing={isRefreshing}
          // getItemLayout={getItemLayout}
          ListEmptyComponent={<View style={styles.NoHistoryContainer}><Text>No notifications available</Text></View>}
          ListFooterComponent={renderFooterListComponent}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.7}
        />
      </View>
    </View>
  )
}
