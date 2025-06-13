import { getImage } from '@assets'
import { IClubbedPrizeListData, ICombinedPrizeListData, TOURNAMENT_PRIZE_TYPE, TOURNAMENT_TYPE_MAP } from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomImage } from '@components'
import { translate } from '@translate'

import { getFormattedPrize, images } from '@utils'
import React, { FunctionComponent, JSX, memo, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../../../models/home-tourney-v2'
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
  tourneyLobby: TTourneyDetailsV2Type | null
}

export const PrizeList: FunctionComponent<PrizeListProps> = memo((props) => {
  const { tourneyLobby } = props

  const [loading, setLoading] = useState(true)
  const [clubbedPrizeList, setClubbedPrizeList] = useState<IClubbedPrizeListData[]>([])
  const isPSLTourney = tourneyLobby?.dynamicLobbyData?.tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const prizeType = tourneyLobby?.dynamicLobbyData?.prizeType ?? TOURNAMENT_PRIZE_TYPE.MONEY
  const renderItem = useCallback(({ item }: { item: IClubbedPrizeListData }): JSX.Element => {
    const { rank, amount, isPrizeTicket } = item
    return (
      <View style={styles.CardWrapper}>
        <View style={styles.RankContainer}>
          <CustomFastText style={styles.TableDetailsRank}>{rank}</CustomFastText>
        </View>
        <View style={styles.PrizeContainer}>
          {!isPSLTourney ? <CustomImage style={styles.MoneyIconStyle} source={isPrizeTicket ? getImage('tournament_ticket') : images.image_games_tournament_entry} /> : null}

          <CustomFastText style={styles.TableDetailsPrize}>
            {isPrizeTicket ? translate('tourney.ticket') : `${getFormattedPrize(+amount, prizeType, false, true)}`}
          </CustomFastText>
        </View>
      </View>
    )
  }, [])

  const getData = useRef(async () => {
    setLoading(true)
    if (tourneyLobby) {
      const combinedPrizeListData: ICombinedPrizeListData | undefined = await tourneyLobby.getPrizeListNew()
      if (combinedPrizeListData?.clubbedPrizeList?.length) {
        setClubbedPrizeList(combinedPrizeListData?.clubbedPrizeList)
      }
    }
    setLoading(false)
  }).current

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <ListHeader />
      {loading
        ? (
          <TabLoader />
        )
        : (
          <Reanimated.View entering={FadeIn}>
            <CustomFlashList
              data={clubbedPrizeList?.length ? clubbedPrizeList : []}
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
