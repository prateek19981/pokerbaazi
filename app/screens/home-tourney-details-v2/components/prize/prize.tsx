import { getImage, getLbRankImage } from '@assets'
import { DEFAULT_DYNAMIC_DATA, IClubbedPrizeListData, IDynamicLobbyData, ITourneyDetails } from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomImage, CustomShadowedView } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'

import { convertNumberToCommasKLC, images } from '@utils'
import React, { FC, useCallback, useMemo } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { DealMaking } from '../deal-making/deal-making'
import { ContentObject, ListHeader } from '../list-header/list-header'

import { ITEM_HEIGHT, makeStyles } from './prize.styles'

export interface PrizeScreenProps {
  tourney: TourneyType
  openTable: (roomId?: string) => void
  tourneyDetails: TTourneyDetailsV2Type
  showMainSatelliteNudge?: boolean
}

export const Prize: FC<PrizeScreenProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { description = '' } = tournamentDetails

  const {
    paidPlaces = 0,
    tournamentStatus = 0,
    uniquePlayerCount = 0,
    reentryRebuyCount = 0,
    remainingPlayerCount = 0,
    totalPrizePool = 0
  } = dynamicLobbyData

  const clubbedPrizeList: IClubbedPrizeListData[] = tourneyDetails?.clubbedPrizeList?.length
    ? (tourneyDetails.clubbedPrizeList as IClubbedPrizeListData[])
    : ([] as IClubbedPrizeListData[])

  const totalPrizeAmount = convertNumberToCommasKLC(totalPrizePool, true, false, true, false)
  const contents: ContentObject[] = []

  const totalEntries = uniquePlayerCount + reentryRebuyCount
  if (totalEntries > 0) {
    const totalEntriesFormatted = convertNumberToCommasKLC(totalEntries, false, true, true, false)
    if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(tournamentStatus)) {
      const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayerCount, false, true, true, false)
      contents.push({
        value: `${remainingPlayersCount}/${totalEntriesFormatted}`,
        label: 'Remaining Players',
        image: images.image_games_tournament_players
      })
    } else {
      contents.push({ value: String(totalEntriesFormatted), label: 'Total Entries', image: images.image_games_tournament_players })
    }
  }

  contents.push({ value: String(totalPrizeAmount), label: 'Prize Pool', image: images.image_games_tournament_prize })

  if (paidPlaces) {
    const paidPlacesCount = convertNumberToCommasKLC(paidPlaces, false, true, true, false)
    contents.push({ value: String(paidPlacesCount), label: 'Places Paid', image: getImage('coins_two_without_background') })
  }

  const renderItem = useCallback(({ item }: { item: IClubbedPrizeListData }) => {
    const isPodium = [1, 2, 3].includes(Number(item.rank))
    const lbRankImage = getLbRankImage(Number(item.rank))
    return (
      <CustomShadowedView style={styles.ItemContainer}>
        <View style={styles.FistItemRowContent}>
          {isPodium && lbRankImage
            ? (
              <CustomImage source={lbRankImage} style={styles.PodiumRankImage} contentFit={'contain'} />
            )
            : (
              <CustomFastText style={styles.TextPrimary}>{item.rank}</CustomFastText>
            )}
        </View>

        {item.isPrizeTicket
          ? (
            <View style={styles.ThirdItemRowContent}>
              <CustomImage source={getImage('tournament_icon_satellite')} style={styles.SatelliteToImage} />
              <CustomFastText style={styles.TextPrimaryBlack}>Ticket</CustomFastText>
            </View>
          )
          : (
            <View style={styles.ThirdItemRowContent}>
              <CustomImage style={styles.MoneyIconStyle} source={images.image_games_tournament_entry} contentFit={'contain'} />
              <CustomFastText style={styles.TextPrimaryBlack}>{`${convertNumberToCommasKLC(
                +item.amount,
                true,
                false,
                true
              )}`}</CustomFastText>
            </View>
          )}
      </CustomShadowedView>
    )
  }, [])

  const HeaderComponent = useMemo(() => (
    <View>
      <ListHeader contents={contents} containerStyle={styles.ListHeaderContainerStyle} />
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderFirstItemOfRow}>
          <CustomFastText style={styles.TextCaption}>Rank(s)</CustomFastText>
        </View>

        <View style={styles.HeaderSecondItemOfRow}>
          <CustomFastText style={styles.TextCaption}>Prize</CustomFastText>
        </View>
      </View>
    </View>
  ), [contents])

  return (
    <View style={styles.Container}>
      <DealMaking tourneyDetails={tourneyDetails} />
      <CustomFlashList
        data={clubbedPrizeList}
        ListHeaderComponent={HeaderComponent}
        estimatedItemSize={ITEM_HEIGHT}
        renderItem={renderItem}
        contentContainerStyle={styles.FlatListContentContainer}
        ListEmptyComponent={() => (
          <View style={styles.EmptyList}>
            <CustomFastText style={styles.EmptyListText}>{description}</CustomFastText>
          </View>
        )}
      />
    </View>
  )
}
