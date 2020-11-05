import React, { FunctionComponent as Component } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './prize-list.styles'
import { useObserver } from 'mobx-react-lite'
import { GameTablePrizeListProps } from './prize-list.props'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'

const getItemData = (item, isWinnerList) => {
  const position = isWinnerList ? item.rank : item.label
  const title = isWinnerList ? item.playerName : '-'
  const value = isWinnerList ? item.winAmount : item.value

  const [money, percents] = typeof value === 'string' ? value.split(' ') : [0, 0]
  return { position, title, money, percents }
}

export const PrizeList: Component<GameTablePrizeListProps> = (props) => {
  const store = useStores()
  const prizeList = store.HomeTourneysDetails.prizeList
  const winnerList = store.HomeTourneysDetails.winnerList

  const isWinnerList = !!winnerList && !!winnerList.length
  const list = isWinnerList ? winnerList : prizeList

  const renderItems = ({ item }) => {
    const { position, money, percents } = getItemData(item, isWinnerList)
    return (
      <TouchableOpacity activeOpacity={1} style={styles.CardWrapper}>
        <Text style={styles.TableDetails}>{position}</Text>
        <Text style={styles.TableDetails}>{`${convertNumberToCommasKLC(+money, true, false, true)}  ${percents}`}</Text>
      </TouchableOpacity>
    )
  }

  const ListHeader = () => {
    return (
      <View style={[styles.HeaderContainer, styles.H30]}>
        <Text style={styles.TableDetails}>Rank</Text>
        <Text style={styles.TableDetails}>Prize</Text>
      </View>
    )
  }

  return useObserver(() => (
    <FlatList
      data={list}
      renderItem={renderItems}
      keyExtractor={item => String(item.rank || item.label)}
      ListHeaderComponent={() => <ListHeader />}
      ListEmptyComponent={() => <Text style={styles.EmptyList}>No records available !</Text>}
      initialNumToRender={8}
      extraData={list.length}
      style={styles.ListContainer}
    />
  ))
}
