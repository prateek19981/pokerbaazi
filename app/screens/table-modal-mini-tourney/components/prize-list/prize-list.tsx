import React, { FunctionComponent as Component } from 'react'
import { FlatList, Text, View } from 'react-native'
import { styles } from './prize-list.styles'
import { useObserver } from 'mobx-react-lite'
import { GameTablePrizeListProps } from './prize-list.props'
import { useStores } from '@models'
import { getMoneyValue } from '@utils'

const getItemData = (item, isWinnerList) => {
  const position = isWinnerList ? item.rank : item.label
  const title = isWinnerList ? item.playerName : '-'
  const value = isWinnerList ? item.winAmount : item.value

  const [money, percents] = typeof value === 'string' ? value.split(' ') : [0, 0]
  return { position, title, money, percents }
}

export const PrizeList: Component<GameTablePrizeListProps> = props => {
  const store = useStores()
  const prizeList = store.TourneyStore.MainTourneyDetails.prizeList
  const winnerList = store.TourneyStore.MainTourneyDetails.winnerList

  const isWinnerList = !!winnerList && !!winnerList.length
  const list = isWinnerList ? winnerList : prizeList

  const renderItems = ({ item }) => {
    const { position, money, percents } = getItemData(item, isWinnerList)
    return (
      <View style={styles.CardWrapper}>
        <View style={styles.CardContainer}>
          <View style={styles.TableDetailsContainer}>
            <Text style={styles.TableDetails}>{position}</Text>
          </View>
          <View style={styles.TableDetailsContainer}>
            <Text style={styles.TableDetails}>{`${getMoneyValue(+money)}  ${percents}`}</Text>
          </View>
        </View>
      </View>
    )
  }

  const ListHeader = () => {
    return (
      <View style={[styles.HeaderContainer, styles.H30]}>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Rank</Text>
        </View>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Prize</Text>
        </View>
      </View>
    )
  }

  return useObserver(() => (
    <FlatList
      ListHeaderComponent={() => <ListHeader />}
      data={list}
      renderItem={renderItems}
      keyExtractor={item => item.playerName}
      contentContainerStyle={styles.Container}
      ListEmptyComponent={() => <Text>No records available!</Text>}
      initialNumToRender={8}
    />
  ))
}
