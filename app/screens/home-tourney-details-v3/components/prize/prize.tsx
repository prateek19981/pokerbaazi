import { getImage, getLbRankImage } from '@assets'
import { DEFAULT_DYNAMIC_DATA, IClubbedPrizeListData, IDynamicLobbyData, TOURNAMENT_TYPE_MAP } from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomImage, CustomImageBackground, CustomShadowedView, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getFormattedPrize } from '@utils'
import React, { FC, useCallback, useMemo, useRef, useState } from 'react'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { TabLoader } from '../tab-loader/tab-loader'
import { TabScreenProps } from '../tab-screen.props'

import { ITEM_HEIGHT, makeStyles } from './prize.styles'
import { useStores } from '@models'

export const Prize: FC<TabScreenProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { finalDayPrizeLabel = '', multiDayFinalLevelMsg = '' } = store.AppStaticConfigStore?.messageConfig?.tourney ?? {}

  const { tourneyDetails } = props

  const navigation = useNavigation()

  const parentTourney: TourneyType | undefined = tourneyDetails?.parentTourney || (undefined as unknown as TourneyType)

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
    tournamentTypeId,
    isMultiDay,
    isFinalDay,
    finalLevelBlinds,
    multiDayFinalPayoutUpdated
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

  const onParentTourneyPress = useRef((pressedParentTourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetails', { tourney: pressedParentTourney })
    navigation.dispatch(pushAction)
  }).current

  const openParentTourney = useCallback(() => {
    if (!!onParentTourneyPress && parentTourney) {
      onParentTourneyPress(parentTourney)
    }
  }, [parentTourney, onParentTourneyPress])

  // const totalPrizeAmount = convertNumberToCommasKLC(totalPrizePool || '-', true, false, true, false)
  const totalPrizeAmount = getFormattedPrize(totalPrizePool || '-', prizeType, false, true, false)
  contents.push({ value: String(totalPrizeAmount), label: 'Prize Pool', image: getImage('prize_icon_v2') })

  if (!(isMultiDay && !isFinalDay)) {
    const paidPlacesCount = convertNumberToCommasKLC(paidPlaces || '-', false, true, true, false)
    contents.push({ value: String(paidPlacesCount), label: 'Places Paid', image: getImage('paid_icon_v2') })
  }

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
        <CustomView style={styles.FistItemRowContent}>
          {isPodium && lbRankImage
            ? (
              <CustomImage source={lbRankImage} style={styles.PodiumRankImage} contentFit={'contain'} />
            )
            : (
              <CustomFastText style={styles.TextPrimary}>{item.rank}</CustomFastText>
            )}
        </CustomView>

        {item.isPrizeTicket
          ? (
            <CustomView style={styles.ThirdItemRowContent}>
              <CustomImage source={getImage('tournament_icon_satellite')} style={styles.SatelliteToImage} />
              <CustomFastText style={styles.TextPrimaryBlack}>Ticket</CustomFastText>
            </CustomView>
          )
          : (
            <CustomView style={styles.ThirdItemRowContent}>
              <PrizeItemRenderer item={item} />
            </CustomView>
          )}
      </CustomShadowedView>
    )
  }, [])

  const HeaderComponent = useMemo(() => (
    <CustomView>
      <ListHeader contents={contents} containerStyle={styles.ListHeaderContainerStyle} />
      { !(isMultiDay && !isFinalDay) ?
        <CustomView style={styles.HeaderContainer}>
          <CustomView style={styles.HeaderFirstItemOfRow}>
            <CustomFastText style={styles.TextCaption}>Rank(s)</CustomFastText>
          </CustomView>

          <CustomView style={styles.HeaderSecondItemOfRow}>
            <CustomFastText style={styles.TextCaption}>Prize</CustomFastText>
          </CustomView>
        </CustomView>
        : null
      }
    </CustomView>
  ), [contents, isMultiDay, isFinalDay])

  const FooterComponent = useMemo(() => {
    if ((!(isMultiDay && isFinalDay)))
      return null
    else
      return (
        <CustomShadowedView style={styles.PrizeDialogContainer}>
          <CustomView style={styles.PrizeView}>
            <CustomFastText style={styles.PrizeDescription}>{finalDayPrizeLabel}</CustomFastText>
          </CustomView>
        </CustomShadowedView>
      )}, [finalDayPrizeLabel, isMultiDay, isFinalDay, multiDayFinalPayoutUpdated])

  const EmptyComponent = useMemo(() => {
    if (!(isMultiDay && !isFinalDay))
      return <CustomView style={styles.EmptyList}>
        <CustomFastText style={styles.EmptyListText}>{tourneyDesc}</CustomFastText>
      </CustomView>
    else
      return (
        <CustomView style={styles.MDTPrizeContainer}>
          <CustomImage style={styles.MDTPrizeIcon} source={getImage('mdt_prize_icon')} contentFit={'contain'} />
          <CustomTouchableOpacity onPress={openParentTourney} >
            <CustomImageBackground style={styles.MDTImageBG} source={getImage('mdt_prize_container')} contentFit={'fill'} >
              <CustomView style={styles.MDTInnerContainer}>
                <CustomView style={styles.ParentNameView}>
                  <CustomImage source={getImage('parent_name_adder')} style={styles.ParentNameAdder} />
                  <CustomFastText style={styles.ParentName}>{parentTourney?.tourneyShortName || parentTourney?.tourneyName}</CustomFastText>
                  <CustomImage source={getImage('parent_name_adder')} style={[styles.ParentNameAdder, styles.RotatedImage]} />
                </CustomView>
                <CustomFastText style={styles.ParentTime}>{`Starts on ${formatDate(parentTourney?.startTime, DATE_FORMAT.DD_MMM_YYY_HH_MM_A)}`}</CustomFastText>
                <CustomView style={styles.PrizePoolView}>
                  <CustomImage source={getImage('parent_prize_adder')} style={styles.ParentPrizeAdder} />
                  <CustomImage style={styles.PrizePoolIcon} source={getImage('prize_icon_v2')} />
                  <CustomFastText style={styles.ParentPrize}>{`₹${convertNumberToCommasKLC(parentTourney?.winAmount, true, false, true)}`}</CustomFastText>
                  <CustomImage source={getImage('parent_prize_adder')} style={[styles.ParentPrizeAdder, styles.RotatedImage]} />
                </CustomView>
                <CustomView style={styles.InfoContainer}>
                  <CustomFastText style={styles.BlindLevelText}>{multiDayFinalLevelMsg?.replace('__BLIND_LEVEL__', String(finalLevelBlinds.level))}</CustomFastText>
                </CustomView>
              </CustomView>
            </CustomImageBackground>
          </CustomTouchableOpacity>
        </CustomView>
      )
  }, [finalDayPrizeLabel, isMultiDay, isFinalDay, finalLevelBlinds, parentTourney])

  const getData = useRef(async () => {
    if (tourneyDetails) {
      if (isMultiDay && !isFinalDay) {
        setClubbedPrizeListData([])
      } else {
        const result = await tourneyDetails.getPrizeListNew()
        if (result) {
          setClubbedPrizeListData(result?.clubbedPrizeList?.length ? result.clubbedPrizeList : [])
        }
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
    <CustomView style={styles.Container}>
      {isLoading
        ? (
          <TabLoader />
        )
        : (<>
          <CustomFlashList
            isRefreshing={isRefreshing}
            onRefresh={onRefresh}
            data={clubbedPrizeListData}
            ListHeaderComponent={HeaderComponent}
            estimatedItemSize={ITEM_HEIGHT}
            renderItem={renderItem}
            contentContainerStyle={styles.FlatListContentContainer}
            ListEmptyComponent={EmptyComponent}
          />
          {FooterComponent}
        </>
        )}
    </CustomView>
  )
}
