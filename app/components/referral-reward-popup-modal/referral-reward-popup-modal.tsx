import React from 'react'
import { observer } from 'mobx-react-lite'

import { Button, CustomFastText, CustomImage, CustomLottieView, CustomView, SwipeModal } from '@components'

import { images, convertNumberToCommasKLC, trackEventCleverTap, TRACK_EVENTS, Logger} from '@utils'
import { Lotties } from '@assets'
import { translate } from '@translate'

import { styles } from './referral-reward-popup-modal.styles'
import { useNavigation } from '@react-navigation/native'
import { TransactionType } from '@constants'
import { useStores } from '@models'

export const ReferralRewardPopupModal = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const currentRouteName = store.NavigationState.currentRouteName
  const {
    homeReward: referralAmount = 0,
    isRewardForReferrer = false,
    updateModalLastSeenDay,
    isModalSeenToday
  } = store?.ReferralStore || {}
  const { showBonusModal } = store.CashierStore 
  const { showDailyTaskModal = false, isMissionEnabledForUser = false } = store.MissionsStore
  const { 
    isModalDataLoading,
    isPersonalisedTargetModalSeen = true,
  } = store.UserStore 

  const isLeaderboardModalVisible = store.UserStore.leaderboardWinningsModals.length > 0
  const isMissionModalVisible  = showDailyTaskModal && isMissionEnabledForUser
  const isPersonalisedTargetModalVisible = !isModalDataLoading && !isPersonalisedTargetModalSeen
  const isOtherModalVisible = showBonusModal || isLeaderboardModalVisible || isMissionModalVisible || isPersonalisedTargetModalVisible

  if (isOtherModalVisible) {
    Logger.log({isLeaderboardModalVisible, isMissionModalVisible, isPersonalisedTargetModalVisible, isOtherModalVisible, showBonusModal})
  }

  const isVisible = referralAmount && currentRouteName === 'Home' && !isOtherModalVisible && !isModalSeenToday()

  const onPressViewDetails = () => {
      updateModalLastSeenDay()
      trackEventCleverTap(isRewardForReferrer?TRACK_EVENTS.RAF_BOTTOM_SHEET_CLICKED_REFERRER:TRACK_EVENTS.RAF_BOTTOM_SHEET_CLICKED_REFREE,
      store.AuthStore, {
      screen_name: currentRouteName,
      amount: referralAmount,
    }, true, true)

    navigation.navigate('CashierTransactions', { tab: TransactionType.ALL })
  }

  return (
    <SwipeModal
      enableSwipe={false}
      isVisible={isVisible}
      animationOffset={350}
      slideDirection={'bottom'}
      showHeader={false}
      onBackdropPress={()=>updateModalLastSeenDay()}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      onModalClosing={() => null}
    >
      <CustomView style={styles.Container}>
        <CustomView style={styles.ContentContainer}>
          <CustomView style={styles.TickIconContainer}>
            <CustomLottieView autoPlay loop={false} source={Lotties.CashierWithdrawTxSuccess} style={styles.TickIcon} />
          </CustomView>
          <CustomFastText style={styles.RewardPopUpInfoHeading}>{translate(`referAndEarn.congratulations`)}</CustomFastText>
          <CustomView style={styles.ReferralPopUpRewardInfo}>
            <CustomImage source={images['image_referral_popup_modal']} style={styles.ImageCoin} />
            <CustomView style={styles.PriceGraphicsAndTextContainer}>
              <CustomView style={styles.PriceGraphicsContainer}>
                  <CustomImage source={images['image_star_icon']} style={styles.ImageStarLeft} />
                  <CustomFastText style={styles.ReferralWinningAmount}>
                  {`${translate(`common.rupee`)}${convertNumberToCommasKLC(referralAmount, true, true)}`}
                  </CustomFastText>
                  <CustomImage source={images['image_star_icon']} style={styles.ImageStarRight} />
              </CustomView>
              <CustomFastText numberOfLines={1} style={styles.ReferralRewardType}>{translate('referAndEarn.creditedInWallet')}</CustomFastText>
            </CustomView>
            <CustomView style={styles.ReferralWinningAmountContainer}>
              <CustomFastText numberOfLines={2} style={styles.ReferralRewardInfo}>{
              translate(isRewardForReferrer ? `referAndEarn.weeklyEarningsGenerated`: `referAndEarn.yourDailyEarnings`  )}</CustomFastText>
            </CustomView>
          </CustomView>
          <Button
            title="View details"
            type="solid"
            raised={true}
            buttonStyle={styles.ContinueButton}
            titleStyle={styles.ContinueButtonText}
            onPress={onPressViewDetails}
            loading={false}
            containerStyle={styles.ContinueButtonContainer}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
