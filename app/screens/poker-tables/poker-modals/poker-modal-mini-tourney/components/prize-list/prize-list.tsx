import React, { FunctionComponent } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, fixedToDecimal, FlatList } from '@utils'
import { translate } from '@translate'
import { CustomText, CustomTouchableOpacity } from '@components'

import { GameTablePrizeListProps } from './prize-list.props'
import { styles } from './prize-list.styles'

const ListHeader = () => (
  <View style={[styles.HeaderContainer, styles.H30]}>
    <CustomText style={styles.TableDetails}>Rank</CustomText>
    <CustomText style={styles.TableDetails}>Username</CustomText>
    <CustomText style={styles.TableDetails}>Prize</CustomText>
  </View>
)

const EmptyList = () => (
  <View style={styles.EmptyListContainer}>
    <CustomText style={styles.EmptyListText}>Survivors will qualify for the Final</CustomText>
  </View>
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
    prizeList?.length ? (
      <>
        <ListHeader />
        <FlatList
          data={prizeList}
          renderItem={renderItem}
          keyExtractor={item => String(item.rank || item.label)}
          style={styles.ListContainer}
          contentContainerStyle={styles.FlatListContentContainer}
        />
      </>
    ) : <EmptyList/>
  )
}
