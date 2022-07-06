import React, { FunctionComponent } from 'react'
import { Text, View } from 'react-native'

import { convertNumberToCommasKLC, FlatList, fixedToDecimal } from '@utils'
import { translate } from '@translate'
import { CustomTouchableOpacity } from '@components'

import { GameTablePrizeListProps } from './prize-list.props'
import { styles } from './prize-list.styles'

const ITEM_HEIGHT = 40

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

export const PrizeList: FunctionComponent<GameTablePrizeListProps> = ({ prizeList }) => {
  const renderItems = ({ item }) => {
    const { rank, amount, winPercent, isPrizeTicket } = item
    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.CardWrapper}>
        <Text style={styles.TableDetails}>{rank}</Text>
        <Text style={styles.TableDetails}>
          {
            isPrizeTicket
              ? translate('tourney.ticket')
              : `${convertNumberToCommasKLC(+amount, true, false, true)} (${fixedToDecimal(winPercent, 3, true, false)}%)`
          }
        </Text>
      </CustomTouchableOpacity>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <FlatList
      data={prizeList || []}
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
