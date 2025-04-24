import React, { useMemo, useRef, useEffect, useState } from 'react'
import BottomSheet from '@gorhom/bottom-sheet'
import { observer } from 'mobx-react-lite'
import {
  CustomFastText,
  MissionsDailyTaskCard,
  CustomView,
  CustomImageBackground,
  CustomTouchableOpacity
} from '@components'
import { cooldownDaysCalculator } from '@utils'
import { useStores } from '@models'
import { styles } from './birthday-modal.styles'
import { MissionBirthdayAnimation } from '../mission-birthday-animation/mission-birthday-animation'
import Reanimated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated'
import { StyleSheet } from 'react-native'
import Plotline from 'plotline-engage'

export const BirthdayModal = observer(() => {
  const store = useStores()

  const { birthdayMission = {}, showBirthdayTaskModal = false, userName = '' } = store.MissionsStore
  const bottomSheetRef = useRef<BottomSheet>(null)
  const isBirthdayMission = !!Object.keys(birthdayMission).length
  const CustomReAnimatedView = Reanimated.createAnimatedComponent(CustomView)

  const timeRemaining = new Date(birthdayMission.endTime).getTime() - new Date().getTime()
  const noOfDays = cooldownDaysCalculator(birthdayMission.endTime)
  const isShowTimer = noOfDays < 0 ? false : timeRemaining > 0

  const closeModal = () => {
    bottomSheetRef.current?.close()
  }

  const onClose = () => {
    store.MissionsStore.setShowBirthdayTaskModal(false)
  }

  // Constants for animation durations
  const FIRST_ANIMATION_DURATION = 2500
  const SECOND_ANIMATION_DURATION = 1500

  // Initialize shared value for modal opacity
  const modalOpacity = useSharedValue(0)
  const [isAnimationComplete, setIsAnimationComplete] = useState(false)

  useEffect(() => {
    modalOpacity.value = withDelay(FIRST_ANIMATION_DURATION, withTiming(1, {
      duration: SECOND_ANIMATION_DURATION
    }))
    const totalAnimationDuration = FIRST_ANIMATION_DURATION + SECOND_ANIMATION_DURATION
    const timeout = setTimeout(() => {
      setIsAnimationComplete(true)
    }, totalAnimationDuration)

    return () => clearTimeout(timeout)
  }, [])

  const animatedStylesModal = useAnimatedStyle(() => ({
    opacity: modalOpacity.value
  }))

  const onAnimate = (fromIndex, toIndex) => {
    if (toIndex === -1) {
      Plotline.setShouldDisablePlotline(false)
    } else {
      Plotline.setShouldDisablePlotline(true)
    }
  }

  const ListHeader = useMemo(() => (
    <CustomReAnimatedView style={[styles.HeaderContainer, animatedStylesModal]}>
      <CustomFastText style={styles.HeaderText}>Exclusive Birthday Offer!</CustomFastText>
      <CustomFastText style={styles.HeaderSubText}>
        {`Dear ${userName},\nHappy Birthday! Your special day\ncalls for a special gift from us.`}
      </CustomFastText>
    </CustomReAnimatedView>
  ), [userName])

  if (showBirthdayTaskModal) {
    return (
      <CustomView style={[StyleSheet.absoluteFillObject, styles.ShadowView]}>
        <BottomSheet
          ref={bottomSheetRef}
          backgroundStyle={styles.ContainerBackground}
          handleIndicatorStyle={styles.HandleIndicatorStyle}
          onClose={onClose}
          enablePanDownToClose={true}
          snapPoints={['100%']}
          onAnimate={onAnimate}
        >
          <CustomTouchableOpacity onPress={onClose} style={styles.AbsoluteBackdrop} />
          <CustomView style={styles.Container}>
            <CustomTouchableOpacity onPress={onClose} style={styles.FlexBackDrop} />
            <CustomImageBackground source={require('./assets/bg.png')} resizeMode='stretch'>
              {ListHeader}
              <CustomReAnimatedView style={[styles.ImageBackgroundStyle, animatedStylesModal]}>
                <MissionsDailyTaskCard mission={birthdayMission} isBirthdayMission={isBirthdayMission} onActionComplete={closeModal} showTimer={isShowTimer} />
              </CustomReAnimatedView>
              <CustomView style={styles.AnimationView} pointerEvents={isAnimationComplete ? 'none' : 'auto'}>
                <MissionBirthdayAnimation />
              </CustomView>
            </CustomImageBackground>
          </CustomView>
        </BottomSheet>
      </CustomView>
    )
  }
  return null
})
