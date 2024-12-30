import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon, PtEligibleGamesModal, PtNoWithdrawStreakInfoModal, PtShimmer, ScreenHeader } from '@components'
import { PT_MODAL_TYPES } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@services'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { PTHomeTopNavigator } from '../../navigation/pt-home-navigator'
import PtRewardsModal from './components/pt-rewards-modal/pt-rewards-modal'
import { makeStyles } from './personalised-target-v2.styles'

const screenId = 'PersonalisedTarget'

export const PersonalisedTargetV2 = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()
  const store = useStores()

  const { lifetimeWinningsMap, ptModalType, shimmerMapForLifetimeWinnings, ptModalData, closePtModal, isHowToEarnRewardModalSeen } = store.PersonalisedTargetStoreV2

  const { lifetimeClaimPrizeAmount, lifetimeTicketAmount } = lifetimeWinningsMap

  const [isVisibleRewardsModal, setIsVisibleRewardsModal] = useState(false)

  const openHowToEarnRewardModal = (auto = false) => {
    setIsVisibleRewardsModal(true)
    trackEventCleverTap(TRACK_EVENTS.PT_LISTING_QUESTION_MARK_CLICKED, store.AuthStore, {
      status: auto ? 'auto' : 'manual'
    })
  }

  useEffect(() => {
    if (!isHowToEarnRewardModalSeen) {
      openHowToEarnRewardModal(true)
    }
  }, [])

  const onCloseHowToEarnRewardModal = () => {
    setIsVisibleRewardsModal(false)
    if (!isHowToEarnRewardModalSeen) {
      store.PersonalisedTargetStoreV2.setSeenHowToEarnRewardModal()
    }
  }

  const onPressTile = (screenName) => {
    screenName && navigation.navigate(screenName)
  }

  const HeaderRightComponent = (
    <CustomTouchableOpacity onPress={() => openHowToEarnRewardModal(false)}>
      <Icon name={'header-question'} color={colors.palette.white} size={22} />
    </CustomTouchableOpacity>
  )

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'My Missions'} rightComponent={HeaderRightComponent} />
      <CustomView style={styles.HeaderContainer}>
        <CustomView style={styles.HeaderImageContainer}>
          <CustomImage style={styles.TitleBackgroundImage} source={getImage('image_pt_home_page_title_bg')} resizeMode={'contain'} />
          <CustomText style={styles.HeaderText}>{'Achieve Missions\n& Earn Rewards'}</CustomText>
          <CustomImage style={styles.TargetIllustrationImage} source={getImage('image_pt_target_icon_bg')} resizeMode={'contain'} />
        </CustomView>
        <CustomView style={styles.TotalEarnedButtonsContainer}>
          <CustomView style={styles.TotalEarnedContainer}>
            <CustomView style={styles.RowCenter}>
              <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_icon')} resizeMode={'contain'} />
              <CustomText style={styles.TotalEarnedValue}>{lifetimeClaimPrizeAmount > 0 ? '₹' + convertNumberToCommasKLC(lifetimeClaimPrizeAmount) : '-'}</CustomText>
            </CustomView>
            <CustomText style={styles.TotalEarnedText}>{'Earned Cash'}</CustomText>
            {shimmerMapForLifetimeWinnings.lifetimeClaimPrizeAmount && <PtShimmer shimmerStyle={styles.SlideAnimation} />}
          </CustomView>
          <CustomView style={styles.EmptyGap} />
          <CustomView style={styles.TotalEarnedContainer}>
            <CustomView style={styles.RowCenter}>
              <CustomImage style={styles.TicketsIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
              <CustomText style={styles.TotalEarnedValue}>{lifetimeTicketAmount > 0 ? '₹' + convertNumberToCommasKLC(lifetimeTicketAmount) : '-'}</CustomText>
            </CustomView>
            <CustomText style={styles.TotalEarnedText}>{'Earned Tickets Worth'}</CustomText>
            {shimmerMapForLifetimeWinnings.lifetimeTicketAmount && <PtShimmer shimmerStyle={styles.SlideAnimation} />}
          </CustomView>
        </CustomView>
        <CustomTouchableOpacity style={styles.AllRewardsButton} onPress={onPressTile.bind(null, 'PersonalisedTargetsAllRewards')}>
          <CustomText style={styles.AllRewardsText}>{'All Rewards'}</CustomText>
          <Icon name={'table-arrow-up'} size={10} color={colors.palette.greyD3D} style={styles.RightIcon} />
        </CustomTouchableOpacity>
      </CustomView>
      <PTHomeTopNavigator />
      <PtRewardsModal isVisible={isVisibleRewardsModal} onModalHide={onCloseHowToEarnRewardModal} />
      <PtNoWithdrawStreakInfoModal isVisible={ptModalType === PT_MODAL_TYPES.WITHDRAW_STREAK} onModalHide={closePtModal} />
      <PtEligibleGamesModal eligibleGamesModalData={ptModalData} isVisible={ptModalType === PT_MODAL_TYPES.ELIGIBLE_GAMES} onModalHide={closePtModal} />
    </CustomView>
  )
})