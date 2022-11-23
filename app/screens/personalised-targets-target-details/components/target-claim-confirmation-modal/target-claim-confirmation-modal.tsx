import React from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, PersonalisedTargetsPrizeItem, SwipeModal } from '@components'
import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'

import { styles } from './target-claim-confirmation-modal.styles'

type TargetClaimModalProps = {
  isVisible: boolean
  isClaimInProgress: any
  milestoneToClaim: any
  onConfirm: () => void
  onCloseModal: () => void
}

export const TargetClaimConfirmationModal = (props: TargetClaimModalProps) => {

  const prizeTypes = {
    RCC: 'Real Cash',
    RCB: 'Bonus',
    Commission: 'Commission'
  }
  const { isVisible, milestoneToClaim, isClaimInProgress, onConfirm, onCloseModal } = props

  const { prizes = [], coins = 0, isClaimable = false, isMultiClaimAllowed = false } = milestoneToClaim || {}

  const prizeHint = prizes.filter((prize: { refundType: any }) => prize.refundType) || []

  const tourneyNames = prizeHint?.map((prize: { tournamentName: any }) => prize.tournamentName).join(' and ') || ''

  const prizeValues = prizeHint?.map((prize: { value: string; refundType: string }) => `₹${prize.value} ` + prizeTypes[prize.refundType]).join(' and ') || ''

  return (
    <SwipeModal
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      animationOffset={-350}
      isVisible={isVisible}
      inOutAnimation={'slide'}
      slideDirection={'top'}
    >
      <CustomImageBackground
        resizeMode={'stretch'}
        source={images.target_claim_bg}
        imageStyle={styles.BgImage}
        style={styles.ImageContainer}
      >
        <View style={styles.TargetIconContainer}>
          <CustomImage source={images.target_icon} style={styles.TargetIcon} />
        </View>
        <View style={styles.PrizeContainer}>
          <CustomText style={styles.CoinsText}>{translate('personalisedTarget.totalCoinsToBeUsed')}</CustomText>
          <View style={styles.TargetCoinContainer}>
            <CustomImage source={images.target_coins} style={styles.TargetCoinImage} />
            <CustomText style={styles.TargetText}>{convertNumberToCommasKLC(fixedToDecimal(coins, 2, true))}</CustomText>
          </View>
          <View style={styles.Divider} />
          <CustomText style={[styles.CoinsText, styles.PrizeToClaimText]}>{translate('personalisedTarget.prizeToBeClaimed')}</CustomText>
          {prizes.map((prize: any, index: any) => (
            <PersonalisedTargetsPrizeItem
              key={`prize-${index}`}
              prize={prize}
              containerStyle={styles.NotStartedPrizeContainer}
              textStyle={styles.PrizeText}
              imageStyle={styles.MoneyIcon}
              numberOfLines={3}
              showFullTitle={true}
            />
          ))}
          { prizeHint.length ? (
            <View style={styles.PrizeHintContainer}>
            <CustomText style={styles.PrizeHintText}>{translate(`personalisedTarget.prizeHint`).replace('__TOURNAMENT__', tourneyNames).replace('__PRIZES__', prizeValues)}</CustomText>
          </View>
          ) : null }
        </View>
        <View style={styles.FooterContainer}>
          <CustomImageBackground source={images['image_prize_hint']} resizeMode={'stretch'} style={styles.ClaimableTextContainer}>
            <CustomText style={styles.CanBeClaimedText}>{isClaimable && isMultiClaimAllowed ? translate(`personalisedTarget.multiClaimText`) : translate(`personalisedTarget.singleClaimText`)}</CustomText>
          </CustomImageBackground>
          <CustomText style={styles.ClaimAlertText}>{translate('personalisedTarget.claimAlert')}</CustomText>
          <View style={styles.FooterButtonContainer}>
            <CustomTouchableOpacity onPress={onCloseModal} style={styles.CancelButton}>
              <CustomText style={styles.CancelText}>{translate('pokerTable.cancel')}</CustomText>
            </CustomTouchableOpacity>
            <View style={styles.Separator} />
            <CustomTouchableOpacity onPress={onConfirm} style={styles.ClaimButton}>
              {isClaimInProgress ? (
                <ActivityIndicator color={colors.palette.white} />
              ) : (
                <CustomText style={styles.ClaimText}>{translate('personalisedTarget.claimMilestoneText')}</CustomText>
              )}
            </CustomTouchableOpacity>
          </View>
        </View>
      </CustomImageBackground>
    </SwipeModal>
  )
}
