import { getImage, getLbRankImage } from '@assets'
import {
  DEFAULT_DYNAMIC_DATA,
  IClubbedPrizeListData,
  IDynamicLobbyData,
  ITourneyDetails
} from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomImage, CustomShadowedView } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useFocusEffect } from '@react-navigation/native'
import { useTheme } from '@theme'

import { convertNumberToCommasKLC, images } from '@utils'
import React, { FC, useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { TabLoader } from '../tab-loader/tab-loader'
import { TabScreenProps } from '../tab-screen.props'

import { ITEM_HEIGHT, makeStyles } from './prize.styles'

export const Prize: FC<TabScreenProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props

  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [clubbedPrizeListData, setClubbedPrizeListData] = useState<IClubbedPrizeListData[]>([])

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

  const getData = useRef(async () => {
    if (tourneyDetails) {
      const result = await tourneyDetails.getPrizeListNew()
      if (result) {
        setClubbedPrizeListData(result?.clubbedPrizeList?.length ? result.clubbedPrizeList : [])
      }
    }
    setIsLoading(false)
  }).current

  const onRefresh = useRef(async () => {
    setIsRefreshing(true)
    await getData()
    setIsRefreshing(false)
  }).current

  useFocusEffect(useCallback(() => {
    getData()
  }, []))

  return (
    <View style={styles.Container}>
      {isLoading
        ? (
          <TabLoader />
        )
        : (
          <CustomFlashList
            isRefreshing={isRefreshing}
            onRefresh={onRefresh}
            data={clubbedPrizeListData}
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
        )}
    </View>
  )
}
