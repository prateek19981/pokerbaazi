import React, { FunctionComponent } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, FlatList } from '@utils'
import { translate } from '@translate'
import { CustomText, CustomTouchableOpacity } from '@components'

import { GameTablePrizeListProps } from './prize-list.props'
import { styles } from './prize-list.styles'

const ListHeader = () => (
  <View style={[styles.HeaderContainer, styles.H30]}>
    <CustomText style={styles.TableDetailsRankHeader}>Rank</CustomText>
    <CustomText style={styles.TableDetailsPrize}>Prizes</CustomText>
  </View>
)

const EmptyList = () => (
  <View style={styles.EmptyListContainer}>
    <CustomText style={styles.EmptyListText}>Survivors will qualify for the Final</CustomText>
  </View>
)

export const PrizeList: FunctionComponent<GameTablePrizeListProps> = ({ clubbedPrizeList }) => {

  const renderItem = ({ item }) => {
    const { rank, amount, isPrizeTicket } = item
    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.CardWrapper}>
        <CustomText style={styles.TableDetailsRank}>{rank}</CustomText>
        <CustomText style={styles.TableDetailsPrize}>
          {
            isPrizeTicket
              ? translate('tourney.ticket')
              : `${convertNumberToCommasKLC(+amount, true, false, true)}`
          }
        </CustomText>
      </CustomTouchableOpacity>
    )
  }

  return (
    clubbedPrizeList?.length ? (
      <>
        <ListHeader />
        <FlatList
          data={clubbedPrizeList}
          renderItem={renderItem}
          keyExtractor={item => String(item.rank || item.label)}
          style={styles.ListContainer}
          contentContainerStyle={styles.FlatListContentContainer}
        />
      </>
    ) : <EmptyList/>
  )
}
