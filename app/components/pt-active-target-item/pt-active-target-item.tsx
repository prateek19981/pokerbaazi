import React, { useEffect, useState } from 'react'

import { CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon, PTGameTypeBadge, PtShimmer, PtTimer } from '@components'

import { makeStyles } from './pt-active-target-item.styles'
import { useTheme } from '@theme'
import { getImage } from '@assets'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { ViewStyle } from 'react-native'
import { convertNumberToCommasKLC } from '@services'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { StoreRef } from '@models'

type PersonalisedTargetSummaryActiveTargetProps = {
  targetData?: PtActiveTargetItemType
  containerStyle?: ViewStyle
  showWithdrawStreakInfoModal?: FunctionType
  onPressCallback?: FunctionType
  openEligibleGamesModal?: FunctionType
  trackEvent?: boolean
}

export const PTActiveTargetItem = (props: PersonalisedTargetSummaryActiveTargetProps): React.FC => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()

  const { targetData, containerStyle, showWithdrawStreakInfoModal, onPressCallback, openEligibleGamesModal, trackEvent } = props

  const {
    gameTypes,
    targetId,
    totalPrize,
    isWithdrawStreakEnabled,
    fromDate,
    toDate,
    claimableRewardCount,
    isMulticlaimable = {}
  } = targetData || {}

  const [showPtTimer, setShowPtTimer] = useState(true)
  const rewardAnimationRotation = useSharedValue('0deg')

  const rewardAnimationStyle = useAnimatedStyle(() => ({
    transform: [{rotateZ: rewardAnimationRotation.value}]
  }))

  useEffect(() => {
    rewardAnimationRotation.value = withSequence(
      withTiming('-15deg', {duration: 500}),
      withTiming('0deg', {duration: 3000, easing: Easing.elastic(10)})
    )
  }, [])

  const navigateToPersonalisedTargetDetails = (): void => {
    navigation.navigate('PersonalisedTargetDetailsV2', { targetId })
    onPressCallback?.()
    if (trackEvent) {
      trackEventCleverTap(TRACK_EVENTS.PT_LISTING_CARD_CLICKED, StoreRef.store?.AuthStore, {
        withdraw_streak: isWithdrawStreakEnabled,
        list_type: 'active',
        game_type: gameTypes?.map((item) => item.minigameTypeName).join(','),
        ticket_amount: totalPrize?.ticketAmount,
        cashback_amount: totalPrize?.cashback
      })
    }
  }

  const cashbackRow = (): React.JSX.Element => (
    <CustomView style={styles.CashbackContainer}>
      <CustomView style={styles.MoneyIconContainer}>
        <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_icon')} resizeMode={'contain'} />
      </CustomView>
      <CustomView style={styles.CashbackValueContainer}>
        <CustomText style={styles.CashbackValueText}>
          <CustomText style={styles.CashbackValue}>{'₹'}{convertNumberToCommasKLC(totalPrize?.cashback)}</CustomText>
          {isMulticlaimable.cashback ? ' or above' : ''}
        </CustomText>
        <CustomText style={styles.CashbackText}>{'Cashback'}</CustomText>
      </CustomView>
    </CustomView>
  )

  const ticketRow = (): React.JSX.Element => (
    <CustomView style={styles.TicketContainer}>
      <CustomView style={styles.TicketIconContainer}>
        <CustomImage style={styles.CashMoneyIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
      </CustomView>
      <CustomView style={styles.CashbackValueContainer}>
        <CustomText style={styles.TicketValueText}>
          <CustomText style={styles.CashbackValue}>{'₹'}{convertNumberToCommasKLC(totalPrize?.ticketAmount)}{isMulticlaimable.ticket ? '' : ' worth'}</CustomText>
          {isMulticlaimable.ticket ? ' or above' : ''}
        </CustomText>
        <CustomText style={styles.CashbackText}>{isMulticlaimable.ticket ? 'Worth tickets' : 'Tickets'}</CustomText>
      </CustomView>
    </CustomView>
  )

  return (
    <CustomTouchableOpacity activeOpacity={0.95} style={[styles.ItemContainer, containerStyle]} onPress={navigateToPersonalisedTargetDetails}>
      <CustomView style={styles.TopItemContainer}>
        <CustomView style={styles.RowCenter}>
          <CustomText style={styles.PlayText}>{'Play'}</CustomText>
          {gameTypes?.slice(0, 3).map((value) => (
            <PTGameTypeBadge key={value.minigameTypeId} gameId={value.minigameTypeId} containerStyle={styles.GameTypeBadge} />
          ))}
          <CustomTouchableOpacity disabled={!openEligibleGamesModal} style={styles.MoreButton} onPress={openEligibleGamesModal} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <CustomText style={styles.MoreCountText}>{'+ '}</CustomText>
            <CustomText style={styles.MoreText}>{'more'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
        <CustomView style={styles.DividerContainer}>
          <CustomView style={styles.DashedDivider} />
        </CustomView>
        <CustomView style={styles.RowCenter}>
          {!!totalPrize?.cashback && cashbackRow()}
          <CustomView style={styles.EmptyGap} />
          {!!totalPrize?.ticketAmount && ticketRow()}
          <CustomView style={styles.Flex1} />
          <Icon name={'table-arrow-up'} size={14} color={colors.palette.black212} style={styles.RightIcon} />
        </CustomView>
        {isWithdrawStreakEnabled && <CustomView style={styles.WithdrawStreakContainer}>
          <CustomImage style={styles.FireIcon} source={getImage('image_fire_icon')} resizeMode={'contain'} />
          <CustomText style={styles.NoWithdrawStreakText}>{'No Withdrawal Streak'}</CustomText>
          <CustomTouchableOpacity disabled={!showWithdrawStreakInfoModal} onPress={showWithdrawStreakInfoModal} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <CustomImage style={styles.InfoIcon} source={getImage('image_info')} resizeMode={'contain'} />
          </CustomTouchableOpacity>
        </CustomView>}
      </CustomView>
      <CustomView style={styles.EndTimeContainer}>
        {!!toDate && showPtTimer && <>
          <CustomImage style={styles.ClockIcon} source={getImage('image_clock_icon')} resizeMode={'contain'} />
          <CustomText style={styles.EndsInText}>{'Ends in '}</CustomText>
          <PtTimer screenId={`PTActiveTargetItem${targetId}`} fromDate={fromDate} cooldownDate={toDate} timerEndHandler={() => setShowPtTimer(false)} />
        </>}
        <CustomView style={styles.Flex1} />
        {!!claimableRewardCount && <CustomView>
          <CustomLinearGradient useAngle={true} angle={90} colors={[colors.palette.yellowAE, colors.palette.yellow4DA]} style={styles.RewardsClaimableContainer}>
            <CustomText style={styles.RewardsClaimableText}>{claimableRewardCount}{` Reward${claimableRewardCount > 1 ? 's' : ''} Claimable`}</CustomText>
            <PtShimmer count={2} duration={1000} animationWidth={260} />
          </CustomLinearGradient>
          <Animated.Image  style={[styles.RewardsIcon, rewardAnimationStyle]} source={getImage('image_treasure_chest')} resizeMode={'contain'} />
          {/* <CustomImage style={styles.RewardsIcon} source={getImage('image_treasure_chest')} resizeMode={'contain'} /> */}
        </CustomView>}
      </CustomView>
    </CustomTouchableOpacity>
  )
}
