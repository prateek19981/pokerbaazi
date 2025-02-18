import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useMemo } from 'react'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView, PtShimmer } from '@components'

import { getImage } from '@assets'
import { PT_MODAL_TYPES, SnackbarStatus, ToasterPriority } from '@constants'
import { StoreRef, useStores } from '@models'
import { PersonalisedTargetService } from '@services'
import { useTheme } from '@theme'
import { round } from 'lodash'
import { ViewStyle } from 'react-native'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated'
import { makeStyles } from './pt-reward-item.styles'

type PersonalisedTargetSummaryActiveTargetProps = {
  targetData: PTRewardItemType
  earnedDetails: {
    totalCoinsEarned: number
    totalCoinsConsumed: number
    totalHandsPlayed: number
    totalHandsConsumed: number
  }
  onClaim: FunctionType
  isPtExpired: boolean
}

export const PTRewardItem = (props: PersonalisedTargetSummaryActiveTargetProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const store = useStores()

  const { targetData, earnedDetails, onClaim, isPtExpired } = props
  const { hands, coins, prizes = [], isMegaReward, claimCount } = targetData || {}

  const { totalCoinsConsumed = 0, totalHandsConsumed = 0, totalCoinsEarned = 0, totalHandsPlayed = 0 } = earnedDetails

  const totalCoinsAvailable = round(+(totalCoinsEarned - totalCoinsConsumed), 2)
  const totalHandsAvailable = totalHandsPlayed - totalHandsConsumed

  const isClaimable = totalCoinsAvailable >= coins && totalHandsAvailable >= hands

  const rewardAnimationRotation = useSharedValue('0deg')

  const rewardAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: rewardAnimationRotation.value }]
  }))

  useEffect(() => {
    if (isClaimable) {
      rewardAnimationRotation.value = withSequence(
        withTiming('-15deg', { duration: 500 }),
        withTiming('0deg', { duration: 3000, easing: Easing.elastic(10) })
      )
    }
  }, [])

  const coinsWidthStyle: ViewStyle = { width: coins ? `${(Math.min(totalCoinsAvailable, coins) * 100) / coins}%` : 0 }
  const handsWidthStyle: ViewStyle = { width: hands ? `${(Math.min(totalHandsAvailable, hands) * 100) / hands}%` : 0 }

  const { cashback, tickets } = useMemo(() => PersonalisedTargetService.getPrizesForTargets(prizes), [prizes.length])

  const openAllTicketsModal = (): void => {
    StoreRef.store?.PersonalisedTargetStoreV2.openPtModal(PT_MODAL_TYPES.ALL_TICKETS, tickets)
  }

  const onPressClaim = (): void => {
    const isShortOnCoins = totalCoinsAvailable < coins
    const isShortOnHands = totalHandsAvailable < hands
    const isShort = isShortOnCoins || isShortOnHands
    onClaim({ ...targetData, cashback, tickets }, isShort, isShortOnCoins ? PT_MODAL_TYPES.SHORT_ON_COINS : PT_MODAL_TYPES.SHORT_ON_HANDS)
  }

  const cashbackRow = (): React.JSX.Element => (
    <CustomView style={styles.RowCenter}>
      <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_icon')} resizeMode={'contain'} />
      <CustomText style={styles.CashbackText}>
        <CustomText style={styles.CashbackValue}>
          {'₹'}
          {cashback}
        </CustomText>
        {' Cashback'}
      </CustomText>
    </CustomView>
  )

  const onClickTournament = (tourney) => {
    const { tournamentDetails } = tourney
    const diffInTime = new Date(tournamentDetails?.endDate).getTime() - new Date().getTime()
    if (tournamentDetails?.endDate && diffInTime >= 0) {
      const {
        tourneyId,
        serverId,
        gameType,
        serverUrl,
        tourneyName,
        tourneyShortName,
        lobbyId,
        buyIn,
        tourneyCoinType,
        lobbyName,
        isNGE,
        status
      } = tournamentDetails
      navigation.navigate(isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', {
        tourney: {
          tourneyId: tourneyId,
          serverId: serverId,
          gameType: gameType,
          serverUrl: serverUrl,
          tourneyName: tourneyName,
          tourneyShortName: tourneyShortName,
          lobbyId: lobbyId,
          buyIn: buyIn,
          tourneyCoinType: tourneyCoinType,
          lobbyName: lobbyName,
          isNGE: isNGE,
          status: status
        }
      })
    } else {
      store.ToasterStore.showSnackbar(
        { status: SnackbarStatus.ERROR, error: 'This tournament is no longer available.' },
        { translate: false, priority: ToasterPriority.HIGH }
      )
    }
  }
  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }

  const ticketRow = (): React.JSX.Element => (
    <CustomView style={styles.TicketContainer}>
      <CustomImage style={styles.TicketsIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
      <CustomTouchableOpacity disabled={tickets.length !== 1} hitSlop={hitSlop} onPress={() => onClickTournament(tickets[0])}>
        <CustomText numberOfLines={1} style={[styles.CashbackText, tickets.length === 1 && styles.TextDecoration]}>
          {tickets[0].tournamentName}
        </CustomText>
      </CustomTouchableOpacity>
      {tickets.length > 1 && (
        <CustomTouchableOpacity
          style={styles.MoreButton}
          onPress={openAllTicketsModal}
          hitSlop={hitSlop}
        >
          <CustomText style={styles.MoreCountText}>{`+${tickets.length - 1} `}</CustomText>
          <CustomText style={styles.MoreText}>{'more'}</CustomText>
        </CustomTouchableOpacity>
      )}
    </CustomView>
  )

  const coinsValue = (): React.JSX.Element => (
    <>
      <CustomImage style={styles.CoinsIcon} source={getImage('coin_balance')} resizeMode={'contain'} />
      <CustomText style={styles.CoinsText}>
        {totalCoinsAvailable > 0 && <CustomText style={styles.CoinsAvailableText}>{Math.min(totalCoinsAvailable, coins)}</CustomText>}
        {totalCoinsAvailable > 0 ? '/' : ''}
        {coins}
      </CustomText>
    </>
  )

  const handsValue = (): React.JSX.Element => (
    <>
      <CustomImage style={styles.HandsIcon} source={getImage('image_hands_icon')} resizeMode={'contain'} />
      <CustomText style={styles.HandsText}>
        {totalHandsAvailable > 0 && <CustomText style={styles.CoinsAvailableText}>{Math.min(totalHandsAvailable, hands)}</CustomText>}
        {totalHandsAvailable > 0 ? '/' : ''}
        {hands}
      </CustomText>
    </>
  )

  return (
    <CustomImageBackground
      source={getImage('image_mega_reward_bg')}
      style={styles.ItemContainer}
      resizeMode={isMegaReward ? 'stretch' : 'contain'}
    >
      {isMegaReward && (
        <CustomView style={styles.MegaRewardContainer}>
          {/* <GradientText useAngle={true} angle={90} gradientColors={['#D58817', '#F1B427']} style={styles.MegaRewardText}>
          <CustomText>{'MEGA REWARD'}</CustomText>
        </GradientText> */}
          <CustomImage style={styles.MegaRewardText} source={getImage('image_mega_reward_gradient_text')} resizeMode={'contain'} />
          <Animated.Image
            style={[styles.MegaRewardIcon, rewardAnimationStyle]}
            source={getImage('image_mega_reward_icon')}
            resizeMode={'contain'}
          />
        </CustomView>
      )}
      <CustomView style={[styles.TopItemContainer, !!claimCount && styles.TopItemPadding]}>
        <CustomView style={styles.RowCenter}>
          <CustomView style={styles.Flex1}>
            {!!cashback && cashbackRow()}
            {tickets.length > 0 && ticketRow()}
          </CustomView>
          {/* {cashback ? cashbackRow() : tickets.length > 0 && ticketRow()} */}
          {/* <CustomView style={styles.Flex1} /> */}
          {!isPtExpired
            ? (
              <CustomView style={styles.AlignSelfEnd}>
                {!!claimCount && (
                  <CustomView style={styles.ClaimCountContainer}>
                    <CustomText style={styles.ClaimCountText}>
                      {claimCount}
                      {'x Claimed'}
                    </CustomText>
                  </CustomView>
                )}
                <CustomTouchableOpacity onPress={onPressClaim} style={[styles.ClaimButton, isClaimable && styles.ActiveClaimButton]}>
                  <CustomText style={[styles.ClaimText, isClaimable && styles.ActiveClaimText]}>{'Claim'}</CustomText>
                  {isClaimable && <PtShimmer count={3} animationWidth={160} duration={1000} />}
                </CustomTouchableOpacity>
              </CustomView>
            )
            : (
              <CustomView style={styles.Width80} />
            )}
        </CustomView>
        {/* {!!cashback && tickets.length > 0 && ticketRow()} */}
        {!isPtExpired && (!!coins || !!hands) && (
          <>
            <CustomView style={styles.ProgressBarContainer}>
              <CustomView style={styles.ProgressLineContainer}>
                {!!coins && (
                  <CustomView style={styles.CoinsBar}>
                    <CustomView style={[styles.CoinsActiveProgress, coinsWidthStyle]} />
                  </CustomView>
                )}
                {!!coins && !!hands && (
                  <CustomView style={styles.FlagIconContainer}>
                    <CustomImage style={styles.FlagIcon} source={getImage('image_checkered_flag')} resizeMode={'contain'} />
                  </CustomView>
                )}
                {!!hands && (
                  <CustomView style={[styles.HandsBar, !coins && styles.OnlyHandsBar]}>
                    <CustomView style={[styles.HandsActiveProgress, !coins && styles.LeftRadius8, handsWidthStyle]} />
                  </CustomView>
                )}
                {(!coins || !hands) && (
                  <CustomView style={styles.FlagIconContainer}>
                    <CustomImage style={styles.FlagIcon} source={getImage('image_checkered_flag')} resizeMode={'contain'} />
                  </CustomView>
                )}
              </CustomView>
              <CustomView style={styles.ProgressTitleContainer}>
                <CustomView style={styles.RowWithFlex}>
                  {!!coins && coinsValue()}
                  {!coins && !!hands && handsValue()}
                </CustomView>
                <CustomView style={styles.RowCenter}>
                  <CustomText
                    style={styles.CoinHandTitle}
                  >{`${coins ? 'COINS' : ''}${!!hands && !!coins ? ' + ' : ''}${hands ? 'HANDS' : ''}`}</CustomText>
                </CustomView>
                <CustomView style={[styles.RowWithFlex, styles.JustifyContentEnd]}>{!!coins && !!hands && handsValue()}</CustomView>
              </CustomView>
            </CustomView>
          </>
        )}
      </CustomView>
    </CustomImageBackground>
  )
}
