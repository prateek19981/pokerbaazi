import React, { FunctionComponent } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, FlatList, fixedToDecimal } from '@utils'
import { translate } from '@translate'
import { CustomText, CustomTouchableOpacity } from '@components'

import { GameTablePrizeListProps } from './prize-list.props'
import { styles } from './prize-list.styles'

const ITEM_HEIGHT = 40

const ListHeader = () => {
  return (
    <View style={[styles.HeaderContainer, styles.H30]}>
      <CustomText style={styles.TableDetails}>Rank</CustomText>
      <CustomText style={styles.TableDetails}>Username</CustomText>
      <CustomText style={styles.TableDetails}>Prize</CustomText>
    </View>
  )
}

const EmptyList = () => {
  return (
    <CustomText style={styles.EmptyList}>No records available !</CustomText>
  )
}

export const PrizeList: FunctionComponent<GameTablePrizeListProps> = ({ prizeList, playerEntriesList }) => {
  const renderItems = ({ item }) => {
    const { rank, amount, winPercent, isPrizeTicket, userName = '' } = item
    let username = userName
    if (!username) {
      const currentRank = playerEntriesList?.find((playerEntry) => {
        return Number(playerEntry.status) === 0 && Number(playerEntry.rank) === Number(item.rank)
      })
      if (currentRank) {
        username = currentRank.userName
      }
    }
    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.CardWrapper}>
        <CustomText style={styles.TableDetails}>{rank}</CustomText>
        <CustomText style={styles.TableDetails}>{username || '-'}</CustomText>
        <CustomText style={styles.TableDetails}>
          {
            isPrizeTicket
              ? translate('tourney.ticket')
              : `${convertNumberToCommasKLC(+amount, true, false, true)} (${fixedToDecimal(winPercent, 3, true, false)}%)`
          }
        </CustomText>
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
