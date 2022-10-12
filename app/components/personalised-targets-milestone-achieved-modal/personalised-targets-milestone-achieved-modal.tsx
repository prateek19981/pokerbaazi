import React, { useEffect, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CircularProgress, CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, LottieView, PersonalisedTargetsPrizeItem, SwipeModal } from '@components'
import { images } from '@utils'
import { translate } from '@translate'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { styles } from './personalised-targets-milestone-achieved-modal.styles'
import { CustomLottieView } from '../custom-lottie-view'

const ANIMATION_DURATION = 5000

export const PersonalisedTargetsMilestoneAchievedModal = observer(() => {

  const store = useStores()

  const circularProgressRef = useRef(null)
  const lottieViewRef = useRef(null)
  const timeoutRef = useRef(null)

  const milestone = store.UserStore.personalisedTargets?.activeTargets?.[0]?.milestones?.[0]

  const { achievedMilestone = {} } = store.AppStateStore
  const { prizes = [] } = achievedMilestone || {}

  const isVisible = !!achievedMilestone

  const onCloseModal = useRef(() => {
    store.AppStateStore.setAchievedMilestone(null)
  }).current

  useEffect(() => {
    // store.AppStateStore.setAchievedMilestone(milestone)
  }, [milestone])

  useEffect(() => {
    if (isVisible) {
      timeoutRef.current = setTimeout(onCloseModal, ANIMATION_DURATION)
      circularProgressRef.current?.animate(0, 0)
      circularProgressRef.current?.animate(100, ANIMATION_DURATION)
      lottieViewRef.current.pause()
      lottieViewRef.current.reset()
      lottieViewRef.current.play()
    } else {
      clearTimeout(timeoutRef.current)
    }

  }, [isVisible])

  const renderCircularProgressCap = useRef(() => (
    <View style={styles.Cross}>
      <Icon name={'header-cross'} size={36} color={colors.palette.white} />
    </View>
  )).current

  return (
    <SwipeModal
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      animationOffset={-350}
      isVisible={isVisible}
      contentContainerStyle={styles.ContentContainer}
      inOutAnimation={'slide'}
      slideDirection={'bottom'}
    >
      <CustomLottieView
        ref={lottieViewRef}
        source={require('./assets/congrats.json')}
        style={styles.CongratulationLottie}
        resizeMode={'contain'}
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
        <CustomText style={styles.AchievedMileStoneCount}>You achieved your milestone.</CustomText>
        <CustomImageBackground imageStyle={styles.PriceContainerImage} style={styles.PrizeContainer} source={images.image_star_background}>
          <View style={styles.RewardsContainer}>
            <View style={styles.PriceWonTextContainer}>
              <CustomImage source={images.image_star} style={styles.StarIcon} />
              <CustomText style={styles.CoinsText}>{translate('personalisedTarget.prizeWon')}</CustomText>
              <CustomImage source={images.image_star} style={styles.StarIcon} />
            </View>
            {prizes.map((prize, index) => (
              <PersonalisedTargetsPrizeItem
                key={`prize-${index}`}
                prize={prize}
                containerStyle={styles.NotStartedPrizeContainer}
                textStyle={styles.PrizeText}
                imageStyle={styles.RewardIcon}
                numberOfLines={3}
              />
            ))}
          </View>
        </CustomImageBackground>
      </CustomImageBackground>

      <CustomTouchableOpacity onPress={onCloseModal} style={styles.ModalClosingBottomIcon}>
        <CircularProgress
          ref={circularProgressRef}
          style={styles.CircularProgress}
          size={24}
          width={2}
          value={3}
          tintColor={colors.palette.greyA4A}
          backgroundColor={colors.palette.white}
          renderCap={renderCircularProgressCap}
        />
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})
