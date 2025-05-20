import { getImage, getLbRankImage } from '@assets'
import { DEFAULT_DYNAMIC_DATA, IClubbedPrizeListData, IDynamicLobbyData } from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomImage, CustomShadowedView } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useFocusEffect } from '@react-navigation/native'
import { useTheme } from '@theme'

import { convertNumberToCommasKLC, getFormattedPrize } from '@utils'
import React, { FC, useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { TabLoader } from '../tab-loader/tab-loader'
import { TabScreenProps } from '../tab-screen.props'

import { ITEM_HEIGHT, makeStyles } from './prize.styles'
import { TOURNAMENT_TYPE_MAP } from '@baazi-games/connector-services/connector-sfs/constants'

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

  const {
    paidPlaces = 0,
    tournamentStatus = 0,
    uniquePlayerCount = 0,
    reentryRebuyCount = 0,
    remainingPlayerCount = 0,
    totalPrizePool = 0,
    tourneyDesc = '',
    prizeType,
    tournamentTypeId
  } = dynamicLobbyData

  const isPSL = tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const contents: ContentObject[] = []
  const totalEntries = uniquePlayerCount + reentryRebuyCount
  const totalEntriesFormatted = convertNumberToCommasKLC(totalEntries ||  0, false, true, true, false)

  if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(tournamentStatus)) {
    const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayerCount, false, true, true, false)
    contents.push({
      value: `${remainingPlayersCount}/${totalEntriesFormatted}`,
      label: 'Remaining',
      image: getImage('entries_icon_v2')
    })
  } else {
    contents.push({ value: String(totalEntriesFormatted), label: 'Total Entries', image: getImage('entries_icon_v2') })
  }

  // const totalPrizeAmount = convertNumberToCommasKLC(totalPrizePool || '-', true, false, true, false)
  const totalPrizeAmount = getFormattedPrize(totalPrizePool || '-', prizeType, false, true, false)
  contents.push({ value: String(totalPrizeAmount), label: 'Prize Pool', image: getImage('prize_icon_v2') })

  const paidPlacesCount = convertNumberToCommasKLC(paidPlaces || '-', false, true, true, false)
  contents.push({ value: String(paidPlacesCount), label: 'Places Paid', image: getImage('paid_icon_v2') })

  const PrizeItemRenderer = useCallback(({ item }): React.JSX.Element => {
    if (isPSL) {
      return <CustomFastText style={styles.TextPrimaryBlack}>{getFormattedPrize(
        +item.amount,
        prizeType,
        false,
        true
      )}</CustomFastText>
    } else {
      return <>
        <CustomImage style={styles.MoneyIconStyle} source={getImage('money_icon_v2')} contentFit={'contain'} />
        <CustomFastText style={styles.TextPrimaryBlack}>{`${convertNumberToCommasKLC(
          +item.amount,
          true,
          false,
          true
        )}`}</CustomFastText>
      </>
    }
  }, [isPSL, prizeType])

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
              <PrizeItemRenderer item={item} />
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
                <CustomFastText style={styles.EmptyListText}>{tourneyDesc}</CustomFastText>
              </View>
            )}
          />
        )}
    </View>
  )
}
