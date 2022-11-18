import React from 'react'
import { ActivityIndicator, View } from 'react-native'

import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  PersonalisedTargetsPrizeItem,
  SwipeModal,
} from '@components'
import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'

import { styles } from './personalised-targets-target-details-target-claim-confirmation-modal.styles'

type PersonalisedTargetClaimModalProps = {
  isVisible: boolean
  isClaimInProgress: any
  milestoneToClaim: any
  onConfirm: () => void
  onCloseModal: () => void
}

export const PersonalisedTargetClaimConfirmationModal = (props: PersonalisedTargetClaimModalProps) => {
  const { isVisible, milestoneToClaim, isClaimInProgress, onConfirm, onCloseModal } = props

  const { prizes = [], coins = 0 } = milestoneToClaim || {}

  return (
    <SwipeModal
      tag={'PersonalisedTargetClaimConfirmationModal'}
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      animationOffset={-350}
      isVisible={isVisible}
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
          {prizes.map((prize, index) => (
            <PersonalisedTargetsPrizeItem
              key={`prize-${index}`}
              prize={prize}
              containerStyle={styles.NotStartedPrizeContainer}
              textStyle={styles.PrizeText}
              imageStyle={styles.MoneyIcon}
              numberOfLines={3}
            />
          ))}
        </View>
        <View style={styles.FooterContainer}>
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
