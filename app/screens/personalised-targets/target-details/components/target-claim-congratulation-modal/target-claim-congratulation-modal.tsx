import React, { useEffect, useRef } from 'react'
import { StyleSheet, View } from 'react-native'

import {
  CircularProgress,
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  LottieView,
  SwipeModal,
} from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'

import { styles } from './target-claim-congratulation-modal.styles'
import { colors, Icon } from '@theme'

export interface TargetClaimCongratulationModalProps {}

export const TargetClaimCongratulationModal = observer((props: TargetClaimCongratulationModalProps) => {
  const store = useStores()
  const circularProgressRef = useRef(null)
  const circularTimer = useRef({value: 10})

  const { milestoneDetails, milestoneClaimId, isRewardClaimedModalVisible } = store.PersonalisedTargetStore

  const milestoneData = milestoneClaimId ? milestoneDetails.find((milestone) => milestone.milestoneId === milestoneClaimId) || {} : {}
  const { commission = 0, tournament = '', rcb = 0, rcc = 0, tournamentStartDate='' } = milestoneData  

  const closeModal = useRef(() => {
    store.PersonalisedTargetStore.updateRewardClaimedModal(false)
  }).current

  useEffect(() => {
    const timeout = setTimeout(() => {
      store.PersonalisedTargetStore.updateRewardClaimedModal(false)
    }, 10000)
    const timer = setInterval(() => {
      if(circularTimer.current.value > 0) {
        const value = circularTimer.current.value - 1
        setCountDown(value)
      }
    }, 1000)
    return () => {
      clearInterval(timer)
      clearTimeout(timeout)
    }
  }, [])
  

  const setCountDown = useRef((value) => {
    circularTimer.current.value = value 
    circularProgressRef.current?.animate((100 * value) / 9 , 500)
  }).current

  const renderCircularProgressCap = useRef(() => (
    <View style={styles.Cross}>
      <Icon name={'header-cross'} size={36} color={colors.palette.white} />
    </View>
  )).current  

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
        <CustomText style={styles.AchievedMileStoneCount}>You acheived your milestone.</CustomText>
        <CustomImageBackground imageStyle={styles.PriceContainerImage} style={styles.PrizeContainer} source={images.image_star_background}>
          <View style={styles.RewardsContainer}>
            <View style={styles.PriceWonTextContainer}>
              <CustomImage source={images.image_star} style={styles.StarIcon} />
              <CustomText style={styles.CoinsText}>{translate('personalisedTarget.priceWon')}</CustomText>
              <CustomImage source={images.image_star} style={styles.StarIcon} />
            </View>
            <View>
              {rcc ? (
                <View style={styles.NotStartedPrizeContainer}>
                  <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.RewardIcon} />
                  <CustomText style={styles.PrizeText}>{`${convertNumberToCommasKLC(rcc, true, false, false)} Real Cash Commission`}</CustomText>
                </View>
              ) : null}
              {rcb ? (
                <View style={styles.NotStartedPrizeContainer}>
                  <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.RewardIcon} />
                  <CustomText style={styles.PrizeText}>{`${convertNumberToCommasKLC(rcb, true, false, false)} Real Cash Bonus`}</CustomText>
                </View>
              ) : null}
              {tournament ? (
                <View style={styles.NotStartedPrizeContainer}>
                  <CustomImage resizeMode={'contain'} source={images.image_prize_ticket_icon} style={styles.RewardIcon} />
                  <View>
                    <CustomText style={styles.PrizeText}>{`TICKET: ${tournament}`}</CustomText>
                    <CustomText style={StyleSheet.flatten([styles.PrizeText, styles.TournamentDate])}>{`STARTING AT ${formatDate(tournamentStartDate, DATE_FORMAT.DD_MM_YYYY_hh_mm_A)}`}</CustomText>
                  </View>
                </View>
              ) : null}
              {commission ? (
                <View style={styles.NotStartedPrizeContainer}>
                  <CustomImage resizeMode={'contain'} source={images.milestone_money} style={styles.RewardIcon} />
                  <CustomText style={styles.PrizeText}>
                    {`${convertNumberToCommasKLC(commission, true, false, false)} Commission`}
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
          ref={circularProgressRef}
          style={styles.CircularProgress}
          size={24}
          width={2}
          value={10}
          tintColor={colors.palette.greyA4A}
          backgroundColor={colors.palette.white}
          renderCap={renderCircularProgressCap}
        />
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})
