import React, { useCallback } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC } from '@utils'
import { CustomFlashList, CustomShadowedView, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { TourneyType } from '@constants'

import { ITEM_HEIGHT, makeStyles } from './prize.styles'
import EntryIcon from '../../../../components/common-assets/tournament-entry-icon.svg'
import PrizeIcon from '../../../../components/common-assets/tournament-prize-icon.svg'
import PlayersIcon from '../../../../components/common-assets/tournament-players-icon.svg'
import { ListLoader } from '../loader/loader'

export interface PrizeScreenProps {
  tourney: TourneyType
  openTable: FunctionType
}

const RenderHeader = (props: any) => {
  const { styles, prizeAmount = 0, placesPaid = 0 } = props
  return (
    <View style={styles.HeaderContainer}>
      <View style={styles.HeaderFirstContentContainer}>
        <View style={styles.RowContainer}>
          <View style={styles.ContainerCentered}>
            <View style={styles.RowContainerCentered}>
              <PrizeIcon width={16} height={16} style={styles.IconHeaderStyle}/>
              <CustomText style={styles.TextHeadline}>{convertNumberToCommasKLC(prizeAmount, true, false, true)}</CustomText>
            </View>
            <View style={styles.PrizePoolContainer}>
              <CustomText style={styles.TextMinion}>Prize Pool</CustomText>
            </View>
          </View>
          <View style={styles.ContainerCentered}>
            <View style={styles.RowContainerCentered}>
              <PlayersIcon width={16} height={16} style={styles.IconHeaderStyle}/>
              <CustomText style={styles.TextHeadline}>{placesPaid}</CustomText>
            </View>
            <View style={styles.RowContainerCentered}>
              <CustomText style={styles.TextMinion}>Places Paid</CustomText>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.HeaderRankAndPrizeContainer}>
        <View style={styles.HeaderRankTextContainer}>
          <CustomText style={styles.TextCaptionRank}>Rank</CustomText>
        </View>
        <View style={styles.HeaderPrizeTextContainer}>
          <CustomText style={styles.TextCaptionPrize}>Prize</CustomText>
        </View>
      </View>
    </View>
  )
}

export const Prize: React.FunctionComponent<PrizeScreenProps> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { prizeList, prizeAmount, isLoading, isFinalDay, clubbedPrizeList } = store.HomeTourneysDetails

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
                  <EntryIcon width={16} height={16} style={styles.MoneyIconStyle} />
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
  }, [prizeAmount])

  return (
    <View style={styles.Container}>
      {
        isLoading
          ? <ListLoader />
          : <>
              <CustomFlashList
                data={clubbedPrizeList}
                ListHeaderComponent={() => <RenderHeader styles={styles} prizeAmount={prizeAmount} placesPaid={prizeList?.length || 0} />}
                estimatedItemSize={ITEM_HEIGHT}
                renderItem={renderItem}
                contentContainerStyle={styles.FlatListContentContainer}
                ListEmptyComponent={() => (
                  <View style={styles.EmptyList}>
                    <CustomText style={styles.TextPrimaryBlack}>{isFinalDay ? "" : "Survivors will qualify for the Final"}</CustomText>
                  </View>
                )}
              />
            </>
      }
    </View>
  )
})
