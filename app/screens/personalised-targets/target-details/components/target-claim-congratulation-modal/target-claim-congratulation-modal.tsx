import React, { useEffect, useRef } from 'react'
import { View } from 'react-native'

import {
  CircularProgress,
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  LottieView,
  SwipeModal,
} from '@components'
import { addKLCToNumber, images } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'

import { styles } from './target-claim-congratulation-modal.styles'
import { Device } from '@baazi-games/rn-utils-device'
import { colors, Icon } from '@theme'

export interface TargetClaimCongratulationModalProps {}

export const TargetClaimCongratulationModal = observer((props: TargetClaimCongratulationModalProps) => {
  const store = useStores()
  const { milestoneDetails, milestoneClaimId, isRewardClaimedModalVisible } = store.PersonalisedTargetStore

  const milestoneData = milestoneClaimId ? milestoneDetails.find((milestone) => milestone.milestoneId === milestoneClaimId) || {} : {}
  const { commission = 0, tournament = '', rcb = 0, rcc = 0, coins = 0 } = milestoneData

  const closeModal = useRef(() => {
    store.PersonalisedTargetStore.updateRewardClaimedModal(false)
  }).current

  useEffect(() => {
    setTimeout(() => {
      store.PersonalisedTargetStore.updateRewardClaimedModal(false)
    }, 30000)
  }, [])

  return (
    <SwipeModal
      onBackdropPress={closeModal}
      onModalHide={closeModal}
      showHeader={false}
      animationOffset={-350}
      isVisible={isRewardClaimedModalVisible}
      contentContainerStyle={styles.ContentContainer}
      inOutAnimation={'slide'}
      slideDirection={'bottom'}
    >
      <LottieView
        source={require('./assets/congrats.json')}
        style={styles.CongratulationLottie}
        resizeMode={'cover'}
        autoPlay={true}
        loop={false}
      />
      <View style={styles.BlankView} />
      <CustomImageBackground
        resizeMode={'stretch'}
        source={images.target_claim_bg}
        imageStyle={styles.BgImage}
        style={styles.ImageContainer}
      >
        <View style={styles.TargetIconContainer}>
          <CustomImage source={images.target_icon} style={styles.TargetIcon} />
        </View>
        <CustomText style={styles.AchievedMileStoneCount}>You acheived your number milestone.</CustomText>
        <CustomImageBackground imageStyle={styles.PriceContainerImage} style={styles.PrizeContainer} source={images.image_star_background}>
          <View style={styles.RewardsContainer}>
            <View style={styles.PriceWonTextContainer}>
              <CustomImage source={images.image_star} style={styles.StarIcon} />
              <CustomText style={styles.CoinsText}>{translate('personalisedTarget.priceWon')}</CustomText>
              <CustomImage source={images.image_star} style={styles.StarIcon} />
            </View>
            <View>
              {!rcc ? (
                <View style={styles.NotStartedPrizeContainer}>
                  <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.RewardIcon} />
                  <CustomText style={styles.PrizeText}>{`${
                    rcc.toString().length <= 3 ? rcc : addKLCToNumber(rcc)
                  } Real Cash Commission`}</CustomText>
                </View>
              ) : null}
              {rcb ? (
                <View style={styles.NotStartedPrizeContainer}>
                  <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.RewardIcon} />
                  <CustomText style={styles.PrizeText}>{`${
                    rcb.toString().length <= 3 ? rcb : addKLCToNumber(rcb)
                  } Real Cash Bonus`}</CustomText>
                </View>
              ) : null}
              {!tournament ? (
                <View style={styles.NotStartedPrizeContainer}>
                  <CustomImage resizeMode={'contain'} source={images.image_prize_ticket_icon} style={styles.RewardIcon} />
                  <View>
                    <CustomText style={styles.PrizeText}>{`TICKET: ${tournament}`}</CustomText>
                    {/*TODO: add date and time of claimed tournament ticket*/}
                    <CustomText style={[styles.PrizeText, { fontSize: 10 }]}>tournament Date and time</CustomText>
                  </View>
                </View>
              ) : null}
              {commission ? (
                <View style={styles.NotStartedPrizeContainer}>
                  <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.RewardIcon} />
                  <CustomText style={styles.PrizeText}>
                    {`${commission.toString().length <= 3 ? commission : addKLCToNumber(commission)} Commission`}
                  </CustomText>
                </View>
              ) : null}
            </View>
          </View>
        </CustomImageBackground>
      </CustomImageBackground>

      <CustomTouchableOpacity
        onPress={() => {
          store.PersonalisedTargetStore.updateRewardClaimedModal(false)
        }}
        style={styles.ModalClosingBottomIcon}
      >
        <CircularProgress
          defaultDuration={5000}
          style={styles.CircularProgress}
          size={24}
          width={2}
          value={20}
          tintColor={colors.palette.blue06}
          backgroundColor={colors.palette.white}
          renderCap={() => (
            <View style={styles.Cross}>
              <Icon name={'header-cross'} size={36} color={colors.palette.white} />
            </View>
          )}
        />
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})
