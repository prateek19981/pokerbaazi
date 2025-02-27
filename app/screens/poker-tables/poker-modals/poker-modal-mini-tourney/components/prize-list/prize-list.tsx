import React, { FunctionComponent, JSX } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC } from '@utils'
import { translate } from '@translate'
import { CustomFastText, CustomFlashList, CustomTouchableOpacity } from '@components'

import { GameTablePrizeListProps } from './prize-list.props'
import { ITEM_HEIGHT, styles } from './prize-list.styles'

const ListHeader = (): JSX.Element => (
  <View style={[styles.HeaderContainer, styles.H30]}>
    <CustomFastText style={styles.TableDetailsRankHeader}>Rank</CustomFastText>
    <CustomFastText style={styles.TableDetailsPrize}>Prizes</CustomFastText>
  </View>
)

const EmptyList = (): JSX.Element => (
  <View style={styles.EmptyListContainer}>
    <CustomFastText style={styles.EmptyListText}>Survivors will qualify for the Final</CustomFastText>
  </View>
)

export const PrizeList: FunctionComponent<GameTablePrizeListProps> = ({ clubbedPrizeList }) => {

  const renderItem = ({ item }) => {
    const { rank, amount, isPrizeTicket } = item
    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.CardWrapper}>
        <CustomFastText style={styles.TableDetailsRank}>{rank}</CustomFastText>
        <CustomFastText style={styles.TableDetailsPrize}>
          {
            isPrizeTicket
              ? translate('tourney.ticket')
              : `${convertNumberToCommasKLC(+amount, true, false, true)}`
          }
        </CustomFastText>
      </CustomTouchableOpacity>
    )
  }

  return (
    clubbedPrizeList?.length
      ? (
        <>
          <CustomFlashList
            data={clubbedPrizeList}
            renderItem={renderItem}
            estimatedItemSize={ITEM_HEIGHT}
            keyExtractor={item => String(item.rank || item.label)}
            containerStyle={styles.ListContainer}
            contentContainerStyle={styles.FlashListContentContainer}
            ListHeaderComponent={ListHeader}
          />
        </>
      )
      : <EmptyList/>
  )
}
