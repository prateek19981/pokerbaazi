import React, { FunctionComponent } from 'react'
import { Text, View } from 'react-native'
import { styles } from './prize-list.styles'
import { GameTablePrizeListProps } from './prize-list.props'
import { convertNumberToCommasKLC, FlatList } from '@utils'
import { translate } from '@translate'
import { CustomTouchableOpacity } from '@components'

const ITEM_HEIGHT = 40

const getItemData = (item, isWinnerList) => {
  const position = isWinnerList ? item.rank : item.label
  const title = isWinnerList ? item.playerName : '-'
  const value = isWinnerList ? `${item.winAmount}` : item.value

  const [money, percents] = typeof value === 'string' ? value.split(' ') : [0, 0]
  const isTicket = isNaN(+money) || ((value || '').toLowerCase()).includes('ticket')
  return { position, title, money, percents, isTicket }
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

export const PrizeList: FunctionComponent<GameTablePrizeListProps> = (props) => {
  const { prizeList, winnerList } = props

  const isWinnerList = !!winnerList && !!winnerList.length
  const list = isWinnerList ? winnerList : prizeList

  const renderItems = ({ item }) => {
    const { position, money, percents, isTicket } = getItemData(item, isWinnerList)
    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.CardWrapper}>
        <Text style={styles.TableDetails}>{position}</Text>
        <Text style={styles.TableDetails}>
          {isTicket ? (
            translate('tourney.ticket')
          ) : (
            `${convertNumberToCommasKLC(+money, true, false, true)} ${percents || ''}`
          )}
        </Text>
      </CustomTouchableOpacity>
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
