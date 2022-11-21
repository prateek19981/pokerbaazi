import React, { FunctionComponent } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, fixedToDecimal } from '@utils'
import { translate } from '@translate'
import { CustomFlashList, CustomText, CustomTouchableOpacity } from '@components'

import { GameTablePrizeListProps } from './prize-list.props'
import { ITEM_HEIGHT, styles } from './prize-list.styles'

const ListHeader = () => (
  <View style={[styles.HeaderContainer, styles.H30]}>
    <CustomText style={styles.TableDetails}>Rank</CustomText>
    <CustomText style={styles.TableDetails}>Username</CustomText>
    <CustomText style={styles.TableDetails}>Prize</CustomText>
  </View>
)

const EmptyList = () => (
    <CustomText style={styles.EmptyList}>No records available</CustomText>
)

export const PrizeList: FunctionComponent<GameTablePrizeListProps> = ({ prizeList, playerEntriesList }) => {
  const renderItem = ({ item }) => {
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

  return (
    <>
      <ListHeader />
      <CustomFlashList
        data={prizeList || []}
        renderItem={renderItem}
        estimatedItemSize={ITEM_HEIGHT}
        keyExtractor={item => String(item.rank || item.label)}
        ListEmptyComponent={EmptyList}
        containerStyle={styles.ListContainer}
        contentContainerStyle={styles.FlatListContentContainer}
      />
    </>
  )
}
