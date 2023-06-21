import React, { useCallback, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, CustomImage, CustomPressable, CustomText, CustomTouchableOpacity, Icon, Tooltip } from '@components'
import { convertNumberToCommasKLC, CustomSvg, fixedToDecimal, images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { TourneyType } from '@constants'

import { ITEM_HEIGHT, ITEM_WIDTH, makeStyles } from './prize.styles'
import EntryIcon from '../../../../components/common-assets/tournament-entry-icon.svg'
import PrizeIcon from '../../../../components/common-assets/tournament-prize-icon.svg'
import PlayersIcon from '../../../../components/common-assets/tournament-players-icon.svg'
import { ListLoader } from '../loader/loader'

export interface PrizeScreenProps {
  tourney: TourneyType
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
          <CustomText style={styles.TextCaption}>Rank</CustomText>
        </View>
        <View style={styles.HeaderPrizeTextContainer}>
          <CustomText style={styles.TextCaption}>Prize</CustomText>
        </View>
      </View>
    </View>
  )
}

export const Prize: React.FunctionComponent<PrizeScreenProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { prizeList, prizeAmount, playerEntriesList, isLoading, isFinalDay } = store.HomeTourneysDetails
  const currentUser = prizeList?.find(item => item.userId === store.AuthStore.userId)

  const onItemPress = useRef((userId, userName) => {
    navigation.navigate('DrawerMyCareer', { userId, userName })
  }).current

  const renderPopover = () => (
    <CustomText style={styles.TooltipText}>A Deal was successfully made between the players on the final table</CustomText>
  )

  const renderItem = useCallback(({ item }) => {
    let username = item.userName
    let userId = Number(item.userId)
    if (!username) {
      const currentRank = playerEntriesList?.find((playerEntry) => {
        return Number(playerEntry.status) === 0 && Number(playerEntry.rank) === Number(item.rank)
      })
      if (currentRank) {
        username = currentRank.userName
        userId = Number(currentRank.userId)
      }
    }
    return (
      <View style={styles.ItemContainer}>
        <CustomPressable
          cardView={true}
          animated={!!userId}
          disabled={!userId}
          style={styles.CardContainer}
          onPress={() => onItemPress(userId, username)}
        >
          <View style={styles.FistItemRowContent}>
            {(item.label === 1 && <CustomImage source={images['image_goblet_gold']} style={styles.IconLarge} />) ||
                (item.label === 2 && <CustomImage source={images['image_goblet_silver']} style={styles.IconLarge} />) ||
                (item.label === 3 && <CustomImage source={images['image_goblet_bronze']} style={styles.IconLarge} />) || (
              <CustomText style={styles.TextPrimary}>{item.rank}</CustomText>
            )}
          </View>
          <View style={styles.SecondItemRowContent}>
            <CustomText numberOfLines={1} style={styles.TextPrimary}>{username || '-'}</CustomText>
          </View>

          <View style={styles.DealDone} >
            <Tooltip
              closeOnlyOnBackdropPress={true}
              skipAndroidStatusBar={true}
              pointerColor={colors.palette.white}
              containerStyle={styles.TooltipContainer}
              backgroundColor={colors.palette.white}
              overlayColor={colors.palette.transparent}
              popover={renderPopover()}
              height={63}
              width={139}
            >
              {item.dealDone && <CustomImage source={images['image_deal_icon']} height={16} width={16} /> }
            </Tooltip>
          </View>

          {item.isPrizeTicket
            ? (
                <View style={styles.ThirdItemRowContent}>
                  <Icon name={'my-tickets'} size={16} color={colors.palette.black} style={styles.MoneyIconStyle} />
                  <CustomText style={styles.TextPrimaryBlack}>Ticket</CustomText>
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
                  <CustomText style={styles.TextPrimaryPercent}>{`(${fixedToDecimal(item.winPercent, 3, true, false)}%)`}</CustomText>
                </View>
              )
          }
        </CustomPressable>
      </View>
    )
  }, [prizeAmount])

  const renderListFooter = () => {
    return (
      <CustomTouchableOpacity style={styles.ListFooterContainer} onPress={() => onItemPress(currentUser.userId, currentUser.userName)}>
        <CustomSvg.Svg height={ITEM_HEIGHT} width={ITEM_WIDTH}>
          <CustomSvg.Defs>
            <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
              <CustomSvg.Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
              <CustomSvg.Stop offset="1" stopColor={colors.palette.cyan37} stopOpacity="1" />
            </CustomSvg.LinearGradient>
          </CustomSvg.Defs>
          <CustomSvg.Rect rx={5} ry={5} x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
        </CustomSvg.Svg>
        <View style={styles.LinearGradientContainer}>
          <View style={styles.FistItemRowContent}>
            {(currentUser.label === 1 && <CustomImage source={images['image_goblet_gold']} style={styles.IconLarge} />) ||
            (currentUser.label === 2 && <CustomImage source={images['image_goblet_silver']} style={styles.IconLarge} />) ||
            (currentUser.label === 3 && <CustomImage source={images['image_goblet_bronze']} style={styles.IconLarge} />) || (
              <CustomText style={styles.LinearGradientText}>{currentUser.rank}</CustomText>
            )}
          </View>
          <View style={styles.SecondItemRowContent}>
            <CustomText numberOfLines={1} style={styles.LinearGradientText}>{currentUser.userName || '-'}</CustomText>
          </View>
          {currentUser.isPrizeTicket
            ? (
              <View style={styles.ThirdItemRowContent}>
                <Icon name={'my-tickets'} size={16} color={colors.palette.white} style={styles.MoneyIconStyle} />
                <CustomText style={styles.LinearGradientText}>Ticket</CustomText>
              </View>
              )
            : (
              <View style={styles.ThirdItemRowContent}>
                <EntryIcon width={16} height={16} style={styles.MoneyIconStyle} />
                <CustomText style={styles.LinearGradientText}>{`${convertNumberToCommasKLC(
                  +currentUser.amount,
                  true,
                  false,
                  true,
                )}`}</CustomText>
                <CustomText style={styles.LinearGradientPercent}>{`(${fixedToDecimal(currentUser.winPercent, 3, true, false)}%)`}</CustomText>
              </View>
              )
          }
        </View>
      </CustomTouchableOpacity>
    )
  }

  return (
    <View style={styles.Container}>
      {
        isLoading
          ? <ListLoader />
          : <>
              <CustomFlashList
                data={prizeList}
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
              {currentUser ? renderListFooter() : null}
            </>
      }
    </View>
  )
})
