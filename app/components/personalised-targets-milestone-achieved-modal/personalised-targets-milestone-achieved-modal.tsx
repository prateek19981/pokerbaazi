import React, { useCallback, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import {
  CustomImage,
  CustomImageBackground,
  CustomLottieView,
  CustomText,
  CustomTouchableOpacity,
  PersonalisedTargetsPrizeItem,
  SwipeModal,
} from '@components'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { styles } from './personalised-targets-milestone-achieved-modal.styles'
import { ModalAnimation } from '../swipe-modal/swipe-modal.props'

export const PersonalisedTargetsMilestoneAchievedModal = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const lottieViewRef = useRef(null)
  const timeoutRef = useRef(null)

  const { achievedMilestone = {} } = store.AppStateStore
  const { personalisedTargets } = store.UserStore

  const { prizes = [] } = achievedMilestone || {}

  const isVisible = !!achievedMilestone

  const onCloseModal = useRef(() => {
    store.AppStateStore.clearAchievedMilestone()
  }).current

  const onClaimPress = useCallback(() => {
    navigation.navigate('PersonalisedTargetDetails', { targetId: achievedMilestone.targetId })
    trackEventCleverTap(TRACK_EVENTS.MILESTONE_POP_UP_CLAIM_CLICKED, store.AuthStore, {
      milestoneId: achievedMilestone.milestoneId || '',
      targetId: achievedMilestone.targetId || '',
      targetName: achievedMilestone.targetName
    })
    onCloseModal()
  }, [achievedMilestone])

  useEffect(() => {
    if (isVisible) {
      lottieViewRef.current?.pause()
      lottieViewRef.current?.reset()
      lottieViewRef.current?.play()
      trackEventCleverTap(TRACK_EVENTS.MILESTONE_ACHIEVED_POPUP_SHOWN, store.AuthStore, {
        milestoneId: achievedMilestone.milestoneId || '',
        targetId: achievedMilestone.targetId || '',
        targetName: achievedMilestone.targetName
      })
    } else {
      clearTimeout(timeoutRef.current)
    }

  }, [isVisible])

  if (personalisedTargets?.activeTargets?.length) {
    return (
      <SwipeModal
        onBackdropPress={onCloseModal}
        onModalHide={onCloseModal}
        showHeader={false}
        animationOffset={-350}
        isVisible={isVisible}
        contentContainerStyle={styles.ContentContainer}
        inOutAnimation={ModalAnimation.SLIDE}
        slideDirection={'bottom'}
        tag={'PersonalisedTargetsMilestoneAchievedModal'}
      >
        <View style={styles.LottieContainer} pointerEvents={'none'}>
          <CustomLottieView
            ref={lottieViewRef}
            source={require('./assets/congrats.json')}
            resizeMode={'contain'}
            loop={false}
          />
        </View>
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
          <CustomImageBackground imageStyle={styles.PriceContainerImage}
            style={styles.PrizeContainer}
            source={images.image_star_background}>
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
          <CustomTouchableOpacity onPress={onClaimPress} style={styles.ClaimNowButton}>
            <CustomText style={styles.ClaimNowLabel}>{translate('personalisedTarget.claimNow')}</CustomText>
          </CustomTouchableOpacity>
        </CustomImageBackground>

        <CustomTouchableOpacity onPress={onCloseModal} style={styles.ModalClosingBottomIcon}>
          <Icon name={'header-cross'} size={36} color={colors.palette.white} />
        </CustomTouchableOpacity>
      </SwipeModal>
    )
  }

  return null

})
