import { getImage } from '@assets'
import { IClubbedPrizeListData } from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomImage } from '@components'
import { translate } from '@translate'

import { convertNumberToCommasKLC, images } from '@utils'
import React, { FunctionComponent, JSX, memo, useCallback } from 'react'
import { View } from 'react-native'
import { TabLoader } from '../tab-loader/tab-loader'
import Reanimated, { FadeIn } from 'react-native-reanimated'

import { ITEM_HEIGHT, styles } from './prize-list.styles'

const ListHeader = (): JSX.Element => (
  <View style={[styles.HeaderContainer, styles.H30]}>
    <CustomFastText style={styles.TableDetailsRankHeader}>Rank</CustomFastText>
    <CustomFastText style={styles.TableDetailsPrizeHeader}>Prizes</CustomFastText>
  </View>
)

const ItemSeparator = (): JSX.Element => (
  <View style={styles.ItemSeparator} />
)

const EmptyList = (): JSX.Element => (
  <View style={styles.EmptyListContainer}>
    <CustomFastText style={styles.EmptyListText}>Survivors will qualify for the Final</CustomFastText>
  </View>
)

export interface PrizeListProps {
  clubbedPrizeListData: IClubbedPrizeListData[]
  isLoading: boolean
}

export const PrizeList: FunctionComponent<PrizeListProps> = memo((props) => {
  const { isLoading, clubbedPrizeListData } = props

  const renderItem = useCallback(({ item }: { item: IClubbedPrizeListData }): JSX.Element => {
    const { rank, amount, isPrizeTicket } = item
    return (
      <View style={styles.CardWrapper}>
        <View style={styles.RankContainer}>
          <CustomFastText style={styles.TableDetailsRank}>{rank}</CustomFastText>
        </View>
        <View style={styles.PrizeContainer}>
          <CustomImage style={styles.MoneyIconStyle} source={isPrizeTicket ? getImage('tournament_ticket') : images.image_games_tournament_entry} />
          <CustomFastText style={styles.TableDetailsPrize}>
            {isPrizeTicket ? translate('tourney.ticket') : `${convertNumberToCommasKLC(+amount, true, false, true)}`}
          </CustomFastText>
        </View>
      </View>
    )
  }, [])

  return (
    <>
      <ListHeader />
      {isLoading
        ? (
          <TabLoader />
        )
        : (
          <Reanimated.View entering={FadeIn}>
            <CustomFlashList
              data={clubbedPrizeListData?.length ? clubbedPrizeListData : []}
              renderItem={renderItem}
              estimatedItemSize={ITEM_HEIGHT}
              keyExtractor={(item) => String(item.rank || item.label)}
              containerStyle={styles.ListContainer}
              ItemSeparatorComponent={ItemSeparator}
              contentContainerStyle={styles.FlashListContentContainer}
              ListEmptyComponent={EmptyList}
            />
          </Reanimated.View>
        )}
    </>
  )
})
