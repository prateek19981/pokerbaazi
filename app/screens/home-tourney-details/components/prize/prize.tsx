import React, { useCallback } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, images } from '@utils'
import { CustomFlashList, CustomImage, CustomShadowedView, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'
import { TourneyType } from '@constants'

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
    description
  } = tourneyDetails || {}

  const totalPrizeAmount = convertNumberToCommasKLC(prizeAmount, true, false, true, false)
  const contents: ContentObject[] = [
    { value: totalPrizeAmount, label: 'Prize Pool', image: images.image_games_tournament_prize }
  ]

  if (prizeList?.length) {
    const paidPlacesCount = convertNumberToCommasKLC(prizeList.length, false, true, true, false)
    contents.push({ value: paidPlacesCount, label: 'Places Paid', image: images.image_games_tournament_players })
  }

  const renderItem = useCallback(({ item }) => {
    return (
      <CustomShadowedView style={styles.ItemContainer}>
        <CustomTouchableOpacity
          disabled={true}
          style={styles.CardContainer}
        >
          <View style={styles.FistItemRowContent}>
              <CustomText style={styles.TextPrimary}>{item.rank}</CustomText>
          </View>

          {item.isPrizeTicket
            ? (
                <View style={styles.ThirdItemRowContent}>
                  <Icon name={'my-tickets'} size={16} color={isDark ? colors.palette.white : colors.palette.black} style={styles.TicketIconStyle} />
                  <CustomText style={styles.TextPrimaryBlack}>TICKET</CustomText>
                </View>
              )
            : (
                <View style={styles.ThirdItemRowContent}>
                  <CustomImage width={16} height={16} style={styles.MoneyIconStyle} source={images.image_games_tournament_entry} />
                  <CustomText style={styles.TextPrimaryBlack}>{`${convertNumberToCommasKLC(
                    +item.amount,
                    true,
                    false,
                    true,
                  )}`}</CustomText>
                </View>
              )
          }
        </CustomTouchableOpacity>
      </CustomShadowedView>
    )
  }, [prizeAmount, isDark])

  return (
    <View style={styles.Container}>
      {
        isLoading
          ? <ListLoader />
          : <>
              <DealMaking tourneyDetails={tourneyDetails} />
              <CustomFlashList
                data={clubbedPrizeList}
                ListHeaderComponent={() => <ListHeader contents={contents} containerStyle={styles.ListHeaderContainerStyle} />}
                estimatedItemSize={ITEM_HEIGHT}
                renderItem={renderItem}
                contentContainerStyle={styles.FlatListContentContainer}
                ListEmptyComponent={() => (
                  <View style={styles.EmptyList}>
                    <CustomText style={styles.EmptyListText}>{description}</CustomText>
                  </View>
                )}
              />
            </>
      }
    </View>
  )
}
