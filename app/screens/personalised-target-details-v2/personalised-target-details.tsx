import { CustomImage, CustomImageBackground, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon, LoadProgress, PtEligibleGamesModal, PtNoWithdrawStreakInfoModal, PtShimmer, PtTimer, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import React, { useEffect, useState } from 'react'
import { makeStyles } from './personalised-target-details.styles'
import PtInfoModal from './components/pt-info-modal/pt-info-modal'
import { PT_DETAILS_TAB_TYPES, PTDetailsTopNavigator } from '../../navigation/pt-details-navigator'
import { ShortOnCoinsModal } from './components/short-on-coins-modal'
import { getImage } from '@assets'
import { PtAllTicketsModal } from './components/pt-all-tickets-modal'
import { PtUnlockRewardInfoModal } from './components/pt-unlock-reward-info-modal'
import { PtConfirmModal } from './components/pt-confirm-modal'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { GAME_LIST_TYPE, PT_MODAL_TYPES } from '@constants'
import { PTClaimedRewardDetails } from './components/pt-claimed-reward-details'
import { round } from 'lodash'
import { convertNumberToCommasKLC } from '@services'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export interface PersonalisedTargetDetailsProps {
  route: {
    params: {
      targetId: string
      goBackRoute: string
      goBackRouteParams: string
    }
  }
}

export const PersonalisedTargetDetailsV2 = observer((props: PersonalisedTargetDetailsProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()
  const store = useStores()

  const { targetDetails, resetPersonalisedTargetDetails, ptModalType, ptModalData, closePtModal, openPtModal, isWinningCriteriaModalSeen, claimMilestoneOfPersonalisedTarget, shimmerMapForPtDetails, isLoadingPersonalisedTargetDetails, isVisitedClaimedRewardsScreen, setIsVisitedClaimedRewardsScreen } = store.PersonalisedTargetStoreV2

  const { targetId, goBackRouteParams, goBackRoute } = props?.route?.params || {}

  const {
    totalCoinsEarned,
    totalCoinsConsumed,
    totalHandsPlayed,
    totalHandsConsumed,
    gameTypes,
    stakes,
    ofpPoints,
    gameFormat,
    targetName,
    totalPrize,
    isWithdrawStreakEnabled,
    fromDate,
    toDate,
    creationDate,
    claimableRewardCount,
    totalEarnedPrize,
    ptStatus,
    targetType,
    activeRewards
  } = targetDetails

  const isCoinsEnabled = targetType?.includes('coins')
  const isHandsEnabled = targetType?.includes('hands')

  const totalCoinsAvailable = round(+(totalCoinsEarned - totalCoinsConsumed), 2)
  const totalHandsAvailable = totalHandsPlayed - totalHandsConsumed

  const isPtExpired = (ptStatus !== 'active')

  const [isVisibleInfoModal, setIsVisibleInfoModal] = useState(false)
  const [showPtTimer, setShowPtTimer] = useState(true)
  const [initialTab, setInitialTab] = useState('')

  const fetchData = async() => {
    await store.PersonalisedTargetStoreV2.getPersonalisedTargetDetails(targetId)
  }

  const openInfoModal = (auto = false) => {
    setIsVisibleInfoModal(true)
    trackEventCleverTap(TRACK_EVENTS.PT_REWARD_LISTING_QUESTION_MARK_CLICKED, store.AuthStore, {
      status: auto ? 'auto' : 'manual'
    })
  }

  useEffect(() => {
    fetchData()
    if (!isWinningCriteriaModalSeen) {
      openInfoModal(true)
    }
    return resetPersonalisedTargetDetails
  }, [])

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.goBack()
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  const onCloseWinningCriteriaModal = () => {
    setIsVisibleInfoModal(false)
    if (!isWinningCriteriaModalSeen) {
      store.PersonalisedTargetStoreV2.setSeenWinningCriteriaModal()
    }
  }

  const onExpirePt = async () => {
    setShowPtTimer(false)
    await fetchData()
  }

  const onClaimMilestone = async (milestoneData) => {
    const { milestoneId, cashback, tickets } = milestoneData
    const isSuccess = await claimMilestoneOfPersonalisedTarget(targetId, milestoneId)
    if (isSuccess) {
      closePtModal()
      navigation.navigate('PersonalisedTargetsClaimScreen', {
        amount: cashback,
        ticketCount: tickets?.length || 0,
        tickets: tickets,
        continueAction: () => {
          navigation.goBack()
          if (!isVisitedClaimedRewardsScreen) {
            setInitialTab(PT_DETAILS_TAB_TYPES.CLAIMED_REWARDS)
            setIsVisitedClaimedRewardsScreen()
          } else {
            setInitialTab('')
          }
        }
      })
    }
  }

  const startPlayingAction = (): void => {
    if (gameTypes.length === 1 && gameTypes[0].minigameTypeId === 16) {
      navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
    } else {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    }
    closePtModal()
  }

  const HeaderRightComponent = (
    <CustomTouchableOpacity onPress={() => openInfoModal(false)}>
      <Icon name={'header-question'} color={colors.palette.white} size={22} />
    </CustomTouchableOpacity>
  )

  const onPressTile = (screenName, params) => {
    screenName && navigation.navigate(screenName, params)
    trackEventCleverTap(TRACK_EVENTS.PT_REWARD_LISTING_BUTTONS_CLICKED, store.AuthStore, {
      button_name: screenName === 'PersonalisedTargetsCoinsHistory' ? 'coin_balance' : 'hands_played'
    })
  }

  const openPtDetailsModal = (type, data = {}) => {
    openPtModal(type, data)
    trackEventCleverTap(TRACK_EVENTS.PT_REWARD_LISTING_INFO_CLICKED, store.AuthStore, {
      info_button: type === PT_MODAL_TYPES.ELIGIBLE_GAMES ? 'eligible_games' : 'no_withdraw_streak',
      source: 'PersonalisedTargetDetails'
    })
  }

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'My Mission Rewards'} rightComponent={HeaderRightComponent} onBackButtonPress={onBackButtonPress} />
      <CustomLinearGradient colors={[colors.palette.blue35, colors.palette.blue6A]} style={styles.HeaderContainer}>
        {(isCoinsEnabled || isHandsEnabled) && <CustomView style={styles.CoinBalanceRow}>
          {isCoinsEnabled && <CustomTouchableOpacity onPress={onPressTile.bind(null, 'PersonalisedTargetsCoinsHistory', { targetId })} style={[styles.CoinBalanceCard, !isHandsEnabled && styles.SingleCard]}>
            <CustomView style={styles.RowCenter}>
              <CustomImage style={styles.CoinsIcon} source={getImage('coin_balance')} resizeMode={'contain'} />
              <CustomText style={styles.TotalEarnedValue}>{totalCoinsAvailable ? convertNumberToCommasKLC(totalCoinsAvailable) : '-'}</CustomText>
            </CustomView>
            {!isHandsEnabled && <CustomView style={styles.Flex1} />}
            <CustomView style={styles.CoinBalanceContainer}>
              <CustomText style={styles.TotalEarnedText}>{'Coins Balance'}</CustomText>
              <Icon name={'table-arrow-up'} size={10} color={colors.palette.greyD3D} style={styles.RightIcon} />
            </CustomView>
            {shimmerMapForPtDetails.totalCoinsAvailable && <PtShimmer shimmerStyle={styles.SlideAnimation} />}
          </CustomTouchableOpacity>}
          {(isCoinsEnabled && isHandsEnabled) && <CustomView style={styles.EmptyGap} />}
          {isHandsEnabled && <CustomTouchableOpacity onPress={onPressTile.bind(null, 'PersonalisedTargetsHandsPlayed', { targetId })} style={[styles.CoinBalanceCard, !isCoinsEnabled && styles.SingleCard]}>
            <CustomView style={styles.RowCenter}>
              <CustomImage style={styles.CoinsIcon} source={getImage('image_hands_icon')} resizeMode={'contain'} />
              <CustomText style={styles.TotalEarnedValue}>{totalHandsAvailable ? totalHandsAvailable : '-'}</CustomText>
            </CustomView>
            {!isCoinsEnabled && <CustomView style={styles.Flex1} />}
            <CustomView style={styles.CoinBalanceContainer}>
              <CustomText style={styles.TotalEarnedText}>{'Hands Balance'}</CustomText>
              <Icon name={'table-arrow-up'} size={10} color={colors.palette.greyD3D} style={styles.RightIcon} />
            </CustomView>
            {shimmerMapForPtDetails.totalHandsAvailable && <PtShimmer shimmerStyle={styles.SlideAnimation} />}
          </CustomTouchableOpacity>}
        </CustomView>}
        <CustomView style={styles.RewardsCard}>
          <CustomView
            style={styles.RowCenter}
          >
            <CustomText style={styles.AllRewardsText}>{'Rewards Earned'}</CustomText>
          </CustomView>
          <CustomView style={styles.Flex1} />
          <CustomView>
            <CustomView style={[styles.RowCenter, styles.RewardCountHeight]}>
              <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_icon')} resizeMode={'contain'} />
              <CustomText style={styles.TotalEarnedRewardsValue}>
                {totalEarnedPrize?.cashback ? '₹' + convertNumberToCommasKLC(totalEarnedPrize.cashback) : ''}
                <CustomText style={styles.HyphenStyle}>{!(totalEarnedPrize?.cashback) ? '-' : ''}</CustomText>
              </CustomText>
            </CustomView>
            <CustomText style={styles.TotalEarnedText}>{'Cashback'}</CustomText>
          </CustomView>
          <CustomView style={styles.TicketsContainer}>
            <CustomView style={[styles.RowCenter, styles.RewardCountHeight]}>
              <CustomImage style={styles.TicketsIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
              <CustomText style={styles.TotalEarnedRewardsValue}>
                {totalEarnedPrize?.ticketAmount ? '₹' + convertNumberToCommasKLC(totalEarnedPrize.ticketAmount) : ''}
                <CustomText style={styles.HyphenStyle}>{!(totalEarnedPrize?.ticketAmount) ? '-' : ''}</CustomText>
              </CustomText>
            </CustomView>
            <CustomText style={styles.TotalEarnedText}>{'Tickets'}</CustomText>
          </CustomView>
          {(shimmerMapForPtDetails.cashbackEarned || shimmerMapForPtDetails.ticketsEarned) && <PtShimmer shimmerStyle={styles.SlideAnimation} />}
        </CustomView>
        <CustomImageBackground source={getImage(isWithdrawStreakEnabled ? 'image_target_details_bar_bg' : 'image_target_details_bar_half_bg')} style={styles.GradientBarContainer} resizeMode={'stretch'}>
          <CustomView style={styles.EndingTimeBar}>
            <CustomText style={styles.EligibleGamesText}>
              {'Eligible Games'}
            </CustomText>
            <CustomTouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} onPress={() => openPtDetailsModal(PT_MODAL_TYPES.ELIGIBLE_GAMES, targetDetails)}>
              <CustomImage style={styles.InfoIcon} source={getImage('image_info')} resizeMode={'contain'} tintColor={colors.palette.greyD3D} />
            </CustomTouchableOpacity>
          </CustomView>
          {isWithdrawStreakEnabled && <CustomView style={styles.WithdrawStreakBar}>
            <CustomImage style={styles.FireIcon} source={getImage('image_fire_icon')} resizeMode={'contain'} />
            <CustomText style={styles.NoWithdrawStreakText}>{'No Withdrawal Streak'}</CustomText>
            <CustomTouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} onPress={() => openPtDetailsModal(PT_MODAL_TYPES.WITHDRAW_STREAK)}>
              <CustomImage
                style={styles.InfoIcon}
                source={getImage('image_info')}
                resizeMode={'contain'}
                tintColor={colors.palette.greyD3D}
              />
            </CustomTouchableOpacity>
          </CustomView>}
        </CustomImageBackground>
      </CustomLinearGradient>
      {!isPtExpired && showPtTimer && !!toDate && <CustomView style={styles.EndingTimeContainer}>
        <CustomImage style={styles.ClockIcon} source={getImage('image_clock_icon')} resizeMode={'contain'} tintColor={colors.palette.green0F} />
        <CustomText style={styles.EndsInText}>
          {'Ending in '}
        </CustomText>
        <PtTimer screenId={`PersonalisedTargetDetails${targetId}`} fromDate={fromDate} cooldownDate={toDate} timerEndHandler={onExpirePt} timerTextStyle={styles.EndsInBoldText} />
      </CustomView>}
      {isLoadingPersonalisedTargetDetails
        ? <CustomView style={styles.Flex1}>
          <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
        </CustomView>
        : ((activeRewards?.length > 0) ?
          <PTDetailsTopNavigator activeTab={initialTab === PT_DETAILS_TAB_TYPES.CLAIMED_REWARDS ? PT_DETAILS_TAB_TYPES.CLAIMED_REWARDS : PT_DETAILS_TAB_TYPES.ALL_REWARDS} />
          : <PTClaimedRewardDetails showHeader={true} />
        )
      }
      <ShortOnCoinsModal
        ptModalType={ptModalType}
        onModalHide={closePtModal}
        playNowAction={startPlayingAction}
      />
      <PtInfoModal isVisible={isVisibleInfoModal} onModalHide={onCloseWinningCriteriaModal} />
      <PtAllTicketsModal isVisible={ptModalType === PT_MODAL_TYPES.ALL_TICKETS} onModalHide={closePtModal} tickets={ptModalType === PT_MODAL_TYPES.ALL_TICKETS ? ptModalData : []} />
      <PtUnlockRewardInfoModal isVisible={ptModalType === PT_MODAL_TYPES.UNLOCK_REWARDS} onModalHide={closePtModal} />
      <PtNoWithdrawStreakInfoModal isVisible={ptModalType === PT_MODAL_TYPES.WITHDRAW_STREAK} onModalHide={closePtModal} />
      <PtEligibleGamesModal isVisible={ptModalType === PT_MODAL_TYPES.ELIGIBLE_GAMES} onModalHide={closePtModal} eligibleGamesModalData={ptModalData} />
      <PtConfirmModal
        onModalHide={closePtModal}
        isVisible={ptModalType === PT_MODAL_TYPES.CLAIM_MODAL}
        onConfirm={onClaimMilestone}
        modalData={ptModalData}
      />
    </CustomView>
  )
})
