import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, PersonalisedTargetsProgressBar } from '@components'
import React, { useEffect, useRef, useState } from 'react'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming, Easing
} from 'react-native-reanimated'
import { makeStyles } from './table-coins-popup-button.styles'
import { useTheme } from '@theme'
import { AndroidUtils, animateTiming, fixedToDecimal, images } from '@utils'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
// TODO: Do not use @react-native-firebase/firestore directly
import firestore from '@react-native-firebase/firestore'

interface TableCoinsPopupProps {
  sharedComponents: SharedComponentsRef
  roomId: any
  table: any
}

export const TableCoinsPopupButton: React.FunctionComponent<TableCoinsPopupProps> = observer(props => {
  const { colors, isDark } = useTheme()
  const { sharedComponents, roomId, table } = props
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { isLoadingPersonalisedTargetTablePopupData, showPersonalisedTargetTableCoinsPopup, personalisedTargetTablePopupData } = store.UserStore
  const { totalCoinsConsumed, totalCoinsEarned, targetId, activeMilestone } = personalisedTargetTablePopupData || {}
  const { userId } = store.AuthStore
  const [coinsToEarnMore, setCoinsToEarnMore] = useState(0)
  const [milestoneProgress, setMilestoneProgress] = useState(0)

  // Shared animated value
  const sharedAnimatedValue = useSharedValue(0, true)
  const newSharedValue = useSharedValue(0, true)

  // Animated Styles
  const progressContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: sharedAnimatedValue.value
    }
  })
  const innerContainerStyle = useAnimatedStyle(() => {
    return {
      marginLeft: withTiming(sharedAnimatedValue.value * 16, {
        easing: Easing.linear
      })
    }
  })
  const arrowContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: sharedAnimatedValue.value
    }
  })
  const arrowTranslateStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: newSharedValue.value }],
      zIndex: 100
    }
  })
  // Start Animations
  const startAnimations = () => {
    animateTiming(sharedAnimatedValue, 1, { duration: 200 })
  }
  const animateArrowButtonForward = useRef(() => {
    animateTiming(newSharedValue, 188, { duration: 350 })
  }).current
  const animateArrowButtonBackward = useRef(() => {
    animateTiming(newSharedValue, 0, { duration: 350 })
  }).current
  const getPopupData = async () => {
    await store.UserStore.getPersonalisedTargetsTablePopupData(roomId)
  }
  // Render modal
  const renderModal = async() => {
    await store.UserStore.getProfileDetails('Home', ['personalized_target'])
    animateArrowButtonForward()
    sharedComponents?.personalisedTarget?.current?.show()
    sharedComponents.personalisedTarget.current.arrowButtonRef.current = animateArrowButtonBackward
  }
  useEffect(() => {
    if (table.isReady && showPersonalisedTargetTableCoinsPopup && table.userSeated) {
      getPopupData()
      startAnimations()
    }
  }, [showPersonalisedTargetTableCoinsPopup, personalisedTargetTablePopupData, table.userSeated])

  useEffect(() => {
    // TODO: move this subscription code to firestore service file or personalised target store
    const subscriber = firestore()
      .collection('user')
      .doc(String(userId))
      .onSnapshot(documentSnapshot => {
        const allTargets = documentSnapshot?.data()?.personalisedTarget
        if (allTargets?.length) {
          const activeTarget = allTargets.find(target => target.targetId === targetId)
          if (activeTarget) {
            const eligibleCoins = activeTarget?.totalCoinsEarned - totalCoinsConsumed
            const progressPercentage = eligibleCoins < activeMilestone?.coins
              ? Math.max(Math.min(100 * (eligibleCoins / activeMilestone?.coins), 99.99), 0)
              : 100
            const coinsToEarn = activeMilestone?.coins - eligibleCoins
            setCoinsToEarnMore(coinsToEarn)
            setMilestoneProgress(progressPercentage)
          }
          else {
            const eligibleCoins = totalCoinsEarned - totalCoinsConsumed
            const progressPercentage = eligibleCoins < activeMilestone?.coins
              ? Math.max(Math.min(100 * (eligibleCoins / activeMilestone?.coins), 99.99), 0)
              : 100
            const coinsToEarn = activeMilestone?.coins - eligibleCoins
            setCoinsToEarnMore(coinsToEarn)
            setMilestoneProgress(progressPercentage)
          }
        }
      })
    return () => {
      subscriber()
    }

  }, [userId, personalisedTargetTablePopupData])
  return (
    <>
      {
        showPersonalisedTargetTableCoinsPopup &&
        !isLoadingPersonalisedTargetTablePopupData &&
        table.userSeated &&
        !table.isTourney &&
        !AndroidUtils.isDeprecatedAndroid()
          ? (
          <CustomView style={styles.Container}>
            <CustomView style={styles.MoneyBagIconContainer}>
              <CustomImage source={images['image_money_bag']} resizeMode={'cover'} style={styles.MoneyBagIcon} />
            </CustomView>
            <Animated.View style={[styles.ProgressContainer, progressContainerStyle]}>
              <Animated.View style={[styles.InnerContainer, innerContainerStyle]}>
                <CustomText style={styles.CoinsToEarn}>{translate(`personalisedTarget.coinsToGo`)}</CustomText>
                <CustomText numberOfLines={1} style={styles.EarnedCoins}>{`${fixedToDecimal(coinsToEarnMore, 2, false, true)} coins`}</CustomText>
              </Animated.View>
              <CustomView style={styles.Progress}>
                <PersonalisedTargetsProgressBar isAnimated={true} showProgressIndicator={false} progressBackgroundColor={colors.palette.brown6C} progressPercentage={milestoneProgress} />
              </CustomView>
            </Animated.View>
            <Animated.View style={[styles.ArrowButton, arrowContainerStyle, arrowTranslateStyle]}>
              <CustomTouchableOpacity onPress={renderModal} style={styles.ArrowContainer}>
                <CustomImage source={images['image_forward_arrow']} style={styles.ArrowIcon} resizeMode={'contain'}/>
              </CustomTouchableOpacity>
            </Animated.View>
          </CustomView>
            ) : null
      }
    </>
  )
})
