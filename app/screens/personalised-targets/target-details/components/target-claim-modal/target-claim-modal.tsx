import React, { useRef } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { addCommasToNumber, addKLCToNumber, fixedToDecimal, images } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'

import { styles } from './target-claim-modal.styles'

type TargetClaimModalProps = {
  onConfirm: (milestoneId: number) => void
}

export const TargetClaimModal = observer((props: TargetClaimModalProps) => {
  const store = useStores()
  const { isTargetClaimModalVisible, setClaimModalVisible, milestoneDetails, milestoneClaimId } = store.PersonalisedTargetStore
  const { onConfirm } = props

  const milestoneData = milestoneClaimId ? milestoneDetails.find((milestone) => milestone.milestoneId === milestoneClaimId) || {} : {}
  const { commission = 0, tournament = '', rcb = 0, rcc = 0, coins = 0 } = milestoneData

  const closeModal = useRef(() => {
    setClaimModalVisible(false)
  }).current

  const showModal = useRef(() => {
    setClaimModalVisible(true)
  }).current

  const handleClaim = () => onConfirm(milestoneClaimId)

  return (
    <SwipeModal
      onBackdropPress={closeModal}
      onModalHide={closeModal}
      showHeader={false}
      animationOffset={-350}
      isVisible={isTargetClaimModalVisible}
      onModalShow={showModal}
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
            <CustomText style={styles.TargetText}>{addCommasToNumber(fixedToDecimal(coins, 2, true))}</CustomText>
          </View>
          <View style={styles.Divider} />
          <CustomText style={[styles.CoinsText, styles.PrizeToClaimText]}>{translate('personalisedTarget.prizeToBeClaimed')}</CustomText>
          <View>
            {rcc ? (
              <View style={styles.NotStartedPrizeContainer}>
                <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.MoneyIcon} />
                <CustomText style={styles.PrizeText}>{`${rcc.toString().length <= 3 ? rcc : addKLCToNumber(rcc)} Real Cash Commission`}</CustomText>
              </View>
            ) : null}
            {rcb ? (
              <View style={styles.NotStartedPrizeContainer}>
                <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.MoneyIcon} />
                <CustomText style={styles.PrizeText}>{`${rcb.toString().length <= 3 ? rcb : addKLCToNumber(rcb)} Real Cash Bonus`}</CustomText>
              </View>
            ) : null}
            {tournament ? (
              <View style={styles.NotStartedPrizeContainer}>
                <CustomImage resizeMode={'contain'} source={images.image_prize_ticket_icon} style={styles.MoneyIcon} />
                <CustomText numberOfLines={1} style={styles.PrizeText}>
                  {`TICKET: ${tournament}`}
                </CustomText>
              </View>
            ) : null}
            {commission ? (
              <View style={styles.NotStartedPrizeContainer}>
                <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.MoneyIcon} />
                <CustomText style={styles.PrizeText}>
                  {`${commission.toString().length <= 3 ? commission : addKLCToNumber(commission)} Commission`}
                </CustomText>
              </View>
            ) : null}
          </View>
        </View>
        <View style={styles.FooterContainer}>
          <CustomText style={styles.ClaimAlertText}>{translate('personalisedTarget.claimAlert')}</CustomText>
          <View style={styles.FooterButtonContainer}>
            <CustomTouchableOpacity onPress={closeModal} style={styles.CancelButton}>
              <CustomText style={styles.CancelText}>{translate('pokerTable.cancel')}</CustomText>
            </CustomTouchableOpacity>
            <View style={styles.Separator} />
            <CustomTouchableOpacity onPress={handleClaim} style={styles.ClaimButton}>
              <CustomText style={styles.ClaimText}>{translate('personalisedTarget.claimMilestoneText')}</CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
      </CustomImageBackground>
    </SwipeModal>
  )
})
