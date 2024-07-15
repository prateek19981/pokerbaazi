import React, { ForwardedRef, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { CustomImage, CustomLottieView, ModalType, ReanimatedCustomImage, SwipeModal } from '@components'
import Reanimated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { LEFT_END, LEFT_START, RIGHT_END, RIGHT_START, styles } from './modal-fantasy-start-ofc.styles'
import { Device } from '@utils'
import { Portal } from '@gorhom/portal'
import { getImage, Lotties } from '@assets'

export interface ModalStartFantasyOFCRef {
  show: () => void
  hide: () => void
}

const TimelineDuration = {
  START: 0,
  MOVE_SIDE_SCREENS: 300,
  SCALE_CENTER_SCREEN: 200,
  HIDE_ALL: 210
}
const InterpolationRange = [
  TimelineDuration.START,
  TimelineDuration.START + TimelineDuration.MOVE_SIDE_SCREENS,
  TimelineDuration.START + TimelineDuration.MOVE_SIDE_SCREENS + TimelineDuration.SCALE_CENTER_SCREEN,
  TimelineDuration.START + TimelineDuration.MOVE_SIDE_SCREENS + TimelineDuration.SCALE_CENTER_SCREEN + TimelineDuration.HIDE_ALL
]

export const ModalStartFantasyOFC = forwardRef((props, ref: ForwardedRef<ModalStartFantasyOFCRef>) => {
  const fantasyStartModal = useRef(null)
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [playLottie, setPlayLottie] = useState<boolean>(false)
  const timeline = useSharedValue(0, true)

  const leftImageStyle = useAnimatedStyle(() => {
    const translateX = interpolate(timeline.value, InterpolationRange, [LEFT_START, LEFT_END, LEFT_END, LEFT_START])
    return {
      transform: [{ translateX }]
    }
  })

  const rightImageStyle = useAnimatedStyle(() => {
    const translateX = interpolate(timeline.value, InterpolationRange, [RIGHT_START, RIGHT_END, RIGHT_END, RIGHT_START])
    return {
      transform: [{ translateX }]
    }
  })

  const centerImageStyle = useAnimatedStyle(() => {
    const opacity = interpolate(timeline.value, InterpolationRange, [0, 0, 1, 0])
    const scale = interpolate(timeline.value, InterpolationRange, [2, 2, 1, 2])
    return {
      opacity,
      transform: [{ scale }]
    }
  })

  const hide = useRef(() => {
    setIsVisible(false)
  }).current

  const finishAnimation = useRef(() => {
    timeline.value = withTiming(InterpolationRange[3], { duration: TimelineDuration.HIDE_ALL }, () => {
      runOnJS(hide)()
    })
  }).current

  const startAnimation = useRef(() => {
    timeline.value = InterpolationRange[0]
    timeline.value = withTiming(InterpolationRange[1], { duration: TimelineDuration.MOVE_SIDE_SCREENS }, (finished) => {
      if (finished) {
        timeline.value = withTiming(InterpolationRange[2], { duration: TimelineDuration.SCALE_CENTER_SCREEN }, (finishedNew) => {
          if (finishedNew) {
            runOnJS(setPlayLottie)(true)
          } else {
            runOnJS(finishAnimation)()
          }
        })
      } else {
        runOnJS(finishAnimation)()
      }
    })
  }).current

  const show = useRef(() => {
    setIsVisible(true)
    startAnimation()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <Portal hostName="FantasyScreenOFC">
      <SwipeModal
        ref={fantasyStartModal}
        isVisible={true}
        onBackdropPress={hide}
        showHeader={false}
        tag={'OFC Fantasy Start Modal'}
        modalType={ModalType.NON_ANIMATED}
        animationOffset={Device.screenHeight}
      >
        <View style={styles.Container}>
          <ReanimatedCustomImage
            source={getImage('ofc_fantasy_screen_left')}
            contentFit={'cover'}
            style={[styles.LeftImage, leftImageStyle]}
          />
          <ReanimatedCustomImage
            source={getImage('ofc_fantasy_screen_right')}
            contentFit={'cover'}
            style={[styles.RightImage, rightImageStyle]}
          />
          <Reanimated.View style={centerImageStyle}>
            <CustomImage
              source={getImage('ofc_fantasy_screen_center')}
              contentFit={'cover'}
              style={styles.CenterImage}
            />
            {playLottie ? (
              <CustomLottieView
                source={Lotties.OFCFantasy}
                loop={false}
                autoPlay={true}
                speed={2}
                style={styles.LottieView}
                onAnimationFinish={finishAnimation}
              />
            ) : null}
          </Reanimated.View>
        </View>
      </SwipeModal>
    </Portal>
  )
})
