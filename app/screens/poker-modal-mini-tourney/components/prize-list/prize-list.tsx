import React, { FunctionComponent as Component } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './prize-list.styles'
import { FlatList } from 'react-native-gesture-handler'
import { GameTablePrizeListProps } from './prize-list.props'
import { convertNumberToCommasKLC } from '@utils'

const ITEM_HEIGHT = 40

const getItemData = (item, isWinnerList) => {
  const position = isWinnerList ? item.rank : item.label
  const title = isWinnerList ? item.playerName : '-'
  const value = isWinnerList ? `${item.winAmount}` : item.value

  const [money, percents] = typeof value === 'string' ? value.split(' ') : [0, 0]
  return { position, title, money, percents }
}

const ListHeader = () => {
  return (
    <View style={[styles.HeaderContainer, styles.H30]}>
      <Text style={styles.TableDetails}>Rank</Text>
      <Text style={styles.TableDetails}>Prize</Text>
    </View>
  )
}

const EmptyList = () => {
  return (
    <Text style={styles.EmptyList}>No records available !</Text>
  )
}

export const PrizeList: Component<GameTablePrizeListProps> = (props) => {
  const { prizeList, winnerList } = props

  const isWinnerList = !!winnerList && !!winnerList.length
  const list = isWinnerList ? winnerList : prizeList

  const renderItems = ({ item }) => {
    const { position, money, percents } = getItemData(item, isWinnerList)
    return (
      <TouchableOpacity activeOpacity={1} style={styles.CardWrapper}>
        <Text style={styles.TableDetails}>{position}</Text>
        <Text style={styles.TableDetails}>
          {`${convertNumberToCommasKLC(+money, true, false, true)} ${percents || ''}`}
        </Text>
      </TouchableOpacity>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <FlatList
      data={list}
      renderItem={renderItems}
      keyExtractor={item => String(item.rank || item.label)}
      ListHeaderComponent={() => <ListHeader />}
      ListEmptyComponent={() => <EmptyList/>}
      stickyHeaderIndices={[0]}
      initialNumToRender={8}
      style={styles.ListContainer}
      getItemLayout={getItemLayout}
    />
  )
}
