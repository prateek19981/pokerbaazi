import { CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, PersonalisedTargetsProgressBar } from '@components'
import React, { useEffect, useRef, useState } from 'react'
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated'
import { makeStyles } from './table-coins-popup-button.styles'
import { useTheme } from '@theme'
import { AndroidUtils, fixedToDecimal, images } from '@utils'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import MilestoneAchievedConfetti from './assets/milestone-achieved-confetti.json'
import { DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'

interface TableCoinsPopupProps {
  sharedComponents: SharedComponentsRef
  table: any
}

export const TableCoinsPopupButton: React.FunctionComponent<TableCoinsPopupProps> = observer(props => {
  const { colors } = useTheme()
  const { sharedComponents, table } = props
  const gameState = table.c?.gameState
  const { isAllInFold } = gameState
  const styles = makeStyles(colors)
  const store = useStores()
  const { personalisedTargets } = store.UserStore
  const [showPersonalisedTargetTableCoinsPopup, setShowPersonalisedTargetTableCoinsPopup] = useState(false)
  const { lastSessionDate } = store.AppStateStore

  const [coinsToEarnMore, setCoinsToEarnMore] = useState(0)
  const [milestoneProgress, setMilestoneProgress] = useState(0)
  const [milestoneAchieved, setMilestoneAchieved] = useState(false)
  const allMilestonesAchieved = useRef(false)
  const coinsContainerTranslate = useSharedValue(-50, true)
  // Animated Styles
  const coinsContainerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(coinsContainerTranslate.value, [-30, 0], [0, 1])
  const coinsContainerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(coinsContainerTranslate.value, [-30, 0], [0, 1])
    return {
      opacity,
      transform: [{ translateX: coinsContainerTranslate.value }]
      opacity,
      transform: [{ translateX: coinsContainerTranslate.value }]
    }
  })

  const isFirstSessionOfTheDay = () => {
    if (lastSessionDate) {
      const newDate:any = new Date(formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD))
      const lastDate: any = new Date(formatDate(new Date(lastSessionDate), DATE_FORMAT.YYYY_MM_DD))
      const diffInMilliseconds = Math.abs(newDate - lastDate)
      const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24))
      if (diffInDays >= 1) {
        store.AppStateStore.updateLastSessionDate(new Date().toString())
        return true
      } else {
        return false
      }
    } else {
      store.AppStateStore.updateLastSessionDate(new Date().toString())
      return true
    }
  }

  const renderModal = async() => {
    const activeTargetId = store.UserStore.getActiveTargetOnTable(table.roomId)
    const target = personalisedTargets?.activeTargets.find(target => target.targetId === activeTargetId)
    if (target) {
      const targetData = {
        targetId: target.targetId,
        coinsToEarnMore,
        milestoneProgress,
        activeMilestone: target.activeMilestone,
        allMilestonesAchieved: allMilestonesAchieved.current
      }
      sharedComponents?.personalisedTarget?.current?.show(targetData)
    }
  }

  const resetAnimation = () => {
    coinsContainerTranslate.value = withTiming(-50, { duration: 0 })
  }

  const updateMilestoneAchieved = () => {
    setMilestoneAchieved(false)
    const targetId = store.UserStore.getActiveTargetOnTable(table.roomId)
    const nextMilestone = store.UserStore.updateMyMissionMilestone(targetId)
    if (!nextMilestone) {
      allMilestonesAchieved.current = true
    } else {
      allMilestonesAchieved.current = false
      resetAnimation()
      // eslint-disable-next-line @typescript-eslint/no-use-before-define
      calculateAndRenderMilestone()
    }
  }

  const showMiniView = (autoHide: boolean, milestoneAchieved: boolean) => {
    if (autoHide && milestoneAchieved) {
      coinsContainerTranslate.value = withSequence(withTiming(0, { duration: 700 }), withDelay(5000, withTiming(-30, { duration: 700 }, (finished) => {
        if (finished) {
          runOnJS(updateMilestoneAchieved)()
        }
      })))
    }
    else if (autoHide) {
      coinsContainerTranslate.value = withSequence(withTiming(0, { duration: 700 }), withDelay(6000, withTiming(-30, { duration: 700 })))
    } else {
      coinsContainerTranslate.value = withTiming(0, { duration: 700 })
    }
  }

  async function calculateAndRenderMilestone () {
    const targetId = store.UserStore.getActiveTargetOnTable(table.roomId)
    const activeTargets = personalisedTargets?.activeTargets
    const activeTarget = activeTargets.find(target => target.targetId === targetId)

    if (activeTarget) {
      const { totalCoinsEarned, totalCoinsConsumed, activeMilestone, milestones } = activeTarget
      const eligibleCoins = totalCoinsEarned - totalCoinsConsumed
      const progressPercentage = eligibleCoins < activeMilestone?.coins
        ? Math.max(Math.min(100 * (eligibleCoins / activeMilestone?.coins), 99.99), 0)
        : 100
      const coinsToEarn = activeMilestone?.coins - eligibleCoins
      const nextMilestone = milestones.find((milestone) => milestone.coins > activeTarget.totalCoinsEarned - activeTarget.totalCoinsConsumed)
      setCoinsToEarnMore(coinsToEarn)
      setMilestoneProgress(progressPercentage)
      if (progressPercentage < 100) {
        allMilestonesAchieved.current = false
      }
      if (!showPersonalisedTargetTableCoinsPopup)
        setShowPersonalisedTargetTableCoinsPopup(true)
      if (progressPercentage >= 100 && !allMilestonesAchieved.current) {
        showMiniView(true, true)
        setMilestoneAchieved(true)
      }
      else if (progressPercentage >= 90 && !allMilestonesAchieved.current) {
        showMiniView(false, false)
      } else if (isFirstSessionOfTheDay()) {
        showMiniView(true, false)
      }
      if (!nextMilestone) {
        allMilestonesAchieved.current = true
      }
    } else {
      setShowPersonalisedTargetTableCoinsPopup(false)
    }
  }

  useEffect(() => {
    if (!table.userSeated) {
      resetAnimation()
    }
    if (table.isReady && table.userSeated) {
      calculateAndRenderMilestone()
    }
  }, [personalisedTargets, table.userSeated])

  return (
    <>
      {
        showPersonalisedTargetTableCoinsPopup &&
        table.userSeated &&
        !table.isTourney &&
          !table.isPracticeTable &&
        !AndroidUtils.isDeprecatedAndroid()
          ? (
            <CustomView style={isAllInFold ? [styles.Container, styles.AOFContainerPosition] : [styles.Container, styles.CashGameContainerPosition]}>
              {
                milestoneAchieved ? (<>
                  <CustomTouchableOpacity onPress={renderModal} style={[styles.MoneyBagIconContainer, { borderColor: colors.palette.yellowFFC0 }]}>
                    <CustomLottieView source={MilestoneAchievedConfetti} autoPlay={true} loop={true} style={styles.Confetti} />
                    <CustomImage source={images['image_money_bag']} resizeMode={'cover'} style={styles.MoneyBagIcon} />
                  </CustomTouchableOpacity>
                </>) : (<>
                  <CustomTouchableOpacity onPress={renderModal} style={[styles.MoneyBagIconContainer, { borderColor: colors.palette.blue165 }]}>
                    <CustomImage source={images['image_money_bag']} resizeMode={'cover'} style={styles.MoneyBagIcon} />
                  </CustomTouchableOpacity>
                </>)
              }
              <Animated.View style={[styles.ProgressContainer, coinsContainerStyle]}>
                <CustomView style={styles.InnerContainer}>
                  {
                    milestoneAchieved
                      ? (<>
                      <CustomText style={styles.MilestoneAchieved}>Milestone Achieved</CustomText>
                      </>) : (<><CustomText style={styles.CoinsToEarn}>{translate(`personalisedTarget.coinsToGo`)}</CustomText>
                    <CustomText numberOfLines={1} style={styles.EarnedCoins}>{`${fixedToDecimal(coinsToEarnMore > 0 ? coinsToEarnMore : 0, 2, false, false)} coins`}</CustomText></>)
                  }
                  <CustomView style={styles.Progress}>
                    <PersonalisedTargetsProgressBar isAnimated={true} showProgressIndicator={false} progressBackgroundColor={colors.palette.brown6C} progressPercentage={milestoneProgress} />
                  </CustomView>
                </CustomView>
                <CustomView>
                  <CustomTouchableOpacity onPress={renderModal} style={styles.ArrowContainer}>
                    <CustomImage source={images['image_forward_arrow']} style={styles.ArrowIcon} resizeMode={'contain'}/>
                  </CustomTouchableOpacity>
                </CustomView>
              </Animated.View>
            </CustomView>
            ) : null
      }
    </>
  )
})
