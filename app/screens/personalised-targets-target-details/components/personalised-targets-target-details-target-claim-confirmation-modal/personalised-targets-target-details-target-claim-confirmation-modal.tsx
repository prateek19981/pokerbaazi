import React, { useRef } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, PersonalisedTargetsPrizeItem, SwipeModal } from '@components'
import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'
import { REFUND_MESSAGE_TYPE, REFUND_REASONS_NOTATION, MESSAGE_COMBINATIONS } from '@constants'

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

  const { prizes = [], coins = 0, isClaimable = false, isMultiClaimAllowed = false } = milestoneToClaim || {}

  const prizeHint = prizes.filter((prize: { refundType: any, refundReason: any }) => prize.refundType && prize.refundReason) || []

  const prizeKey = prizeHint.map((prize) => REFUND_REASONS_NOTATION[prize.refundReason]).join('')

  const getPrizeText = (prizeHint, prizeKey) => {
    if (prizeHint.length === 1) {
      return translate(`personalisedTarget.${MESSAGE_COMBINATIONS[prizeKey]}`)
        .replace('__TOURNAMENT_1__', prizeHint[0].tournamentName)
        .replace('__PRIZE_1__', `₹${prizeHint[0].value}`)
        .replace('__PRIZE_TYPE_1__', REFUND_MESSAGE_TYPE[prizeHint[0].refundType])
    } else {
      return translate(`personalisedTarget.${MESSAGE_COMBINATIONS[prizeKey]}`)
        .replace('__TOURNAMENT_1__', prizeHint[0].tournamentName)
        .replace('__PRIZE_1__', `₹${prizeHint[0].value}`)
        .replace('__PRIZE_TYPE_1__', REFUND_MESSAGE_TYPE[prizeHint[0].refundType])
        .replace('__TOURNAMENT_2__', prizeHint[1].tournamentName)
        .replace('__PRIZE_2__', `₹${prizeHint[1].value}`)
        .replace('__PRIZE_TYPE_2__', REFUND_MESSAGE_TYPE[prizeHint[1].refundType])
    }
  }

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
          {prizes.map((prize: any, index: any) => (
            <PersonalisedTargetsPrizeItem
              key={`prize-${index}`}
              prize={prize}
              containerStyle={styles.NotStartedPrizeContainer}
              textStyle={styles.PrizeText}
              imageStyle={styles.MoneyIcon}
              numberOfLines={3}
              showTournamentStartDate={true}
              showFullTitle={true}
            />
          ))}
          {
            prizeHint.length
              ? (<View style={styles.PrizeHintContainer}>
                <CustomText style={styles.PrizeHintText}>{getPrizeText(prizeHint, prizeKey)}</CustomText>
              </View>) : null
          }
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
