import { getImage } from '@assets'
import { TOURNEY_LIST_STATUS } from '@constants'
import React, { useCallback, useMemo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, images } from '@utils'
import { CustomFastText, CustomFlashList, CustomImage, CustomShadowedView, Icon } from '@components'
import { useTheme } from '@theme'
import { getLbRankImage } from '../../../poker-tables/poker-modals/poker-modal-user-info/components/user-info/user-info.tsx'

import { ITEM_HEIGHT, makeStyles } from './prize.styles'
import { ListLoader } from '../loader/loader'
import { DealMaking } from '../deal-making/deal-making'
import { ContentObject, ListHeader } from '../list-header/list-header'

export interface PrizeScreenProps {
  tourney: TourneyType
  openTable: FunctionType
  tourneyDetails: any
  showMainSatelliteNudge?: boolean
}

export const Prize: React.FunctionComponent<PrizeScreenProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props

  const {
    prizeList,
    prizeAmount,
    isLoading,
    clubbedPrizeList,
    description,
    entrants = 0,
    reEntries = 0,
    addOnCount = 0,
    status,
    remainingPlayers,
  } = tourneyDetails || {}

  const totalPrizeAmount = convertNumberToCommasKLC(prizeAmount, true, false, true, false)
  const contents: ContentObject[] = []

  const totalEntries = Number(entrants) + Number(reEntries) + Number(addOnCount)
  if (totalEntries > 0) {
    const totalEntriesFormatted = convertNumberToCommasKLC(totalEntries, false, true, true, false)
    if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(status)) {
      const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayers, false, true, true, false)
      contents.push({ value: `${remainingPlayersCount}/${totalEntriesFormatted}`, label: 'Remaining Players', image: images.image_games_tournament_players })
    } else {
      contents.push({ value: totalEntriesFormatted, label: 'Total Entries', image: images.image_games_tournament_players })
    }
  }

  contents.push({ value: totalPrizeAmount, label: 'Prize Pool', image: images.image_games_tournament_prize })

  if (prizeList?.length) {
    const paidPlacesCount = convertNumberToCommasKLC(prizeList.length, false, true, true, false)
    contents.push({ value: paidPlacesCount, label: 'Places Paid', image: getImage('coins_two_without_background') })
  }

  const renderItem = useCallback(({ item }) => {
    const isPodium = [1,2,3].includes(Number(item.rank))
    const lbRankImage = getLbRankImage(Number(item.rank))
    return (
      <CustomShadowedView style={styles.ItemContainer}>
        <View style={styles.FistItemRowContent}>
          {isPodium && lbRankImage? (
            <CustomImage source={images[lbRankImage]} style={styles.PodiumRankImage} contentFit={'contain'}/>
          ) : (
            <CustomFastText style={styles.TextPrimary}>{item.rank}</CustomFastText>
          )}
        </View>

        {item.isPrizeTicket
          ? (
              <View style={styles.ThirdItemRowContent}>
                <Icon name={'my-tickets'} size={16} color={isDark ? colors.palette.white : colors.palette.black} style={styles.TicketIconStyle} />
                <CustomFastText style={styles.TextPrimaryBlack}>TICKET</CustomFastText>
              </View>
            )
          : (
              <View style={styles.ThirdItemRowContent}>
                <CustomImage style={styles.MoneyIconStyle} source={images.image_games_tournament_entry} contentFit={'contain'} />
                <CustomFastText style={styles.TextPrimaryBlack}>{`${convertNumberToCommasKLC(
                  +item.amount,
                  true,
                  false,
                  true,
                )}`}</CustomFastText>
              </View>
            )
        }
      </CustomShadowedView>
    )
  }, [prizeAmount, isDark])

  const HeaderComponent = useMemo(() => {
    return (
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
    )
  }, [contents])

  return (
    <View style={styles.Container}>
      {
        isLoading
          ? <ListLoader />
          : (
            <>
              <DealMaking tourneyDetails={tourneyDetails} />
              <CustomFlashList
                data={clubbedPrizeList}
                ListHeaderComponent={HeaderComponent as any}
                estimatedItemSize={ITEM_HEIGHT}
                renderItem={renderItem}
                contentContainerStyle={styles.FlatListContentContainer}
                ListEmptyComponent={() => (
                  <View style={styles.EmptyList}>
                    <CustomFastText style={styles.EmptyListText}>{description}</CustomFastText>
                  </View>
                )}
              />
            </>
          )
      }
    </View>
  )
}
