import React, { ForwardedRef, forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { CustomLottieView, ModalType, ReanimatedCustomImage, SwipeModal } from '@components'
import { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { styles } from './modal-fantasy-start-ofc.styles'
import { animateTiming, Device } from '@utils'
import { Portal } from '@gorhom/portal'
import { getImage, Lotties } from '@assets'

export interface ModalStartFantasyOFCRef {
  show: () => void
  hide: () => void
}

export const ModalStartFantasyOFC = forwardRef((props, ref: ForwardedRef<ModalStartFantasyOFCRef>) => {
  const fantasyStartModal = useRef(null)
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [playLottie, setPlayLottie] = useState<boolean>(false)
  const position = useSharedValue(0, true)
  const opacity = useSharedValue(0, true)
  const timeout = useRef(null)

  const leftImageStyle = useAnimatedStyle(() => {
    const translateX = interpolate(position.value, [0, 1], [-Device.screenWidth / 2, 0])
    return {
      transform: [{ translateX }]
    }
  })

  const rightImageStyle = useAnimatedStyle(() => {
    const translateX = interpolate(position.value, [0, 1], [Device.screenWidth, Device.screenWidth / 2])
    return {
      transform: [
        { translateX }
      ]
    }
  })

  const centerImageStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    }
  })

  const startAnimation = useRef(async () => {
    await animateTiming(position, 1, { duration: 300 })
    await animateTiming(opacity, 1, { duration: 200 })
    setPlayLottie(true)
    timeout.current = setTimeout(() => {
      resetAnimation()
    }, 2300)
  }).current

  const resetAnimation = useRef(async () => {
    animateTiming(opacity, 0, { duration: 150 })
    await animateTiming(position, 0, { duration: 200 })
    setPlayLottie(false)
    hideModal()
    clearTimeout(timeout.current)
    timeout.current = null
  }).current

  const hide = useRef(() => {
    fantasyStartModal?.current?.hide()
  }).current

  const hideModal = useRef(() => {
    setIsVisible(false)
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
        onBackdropPress={hideModal}
        showHeader={false}
        tag={'OFC Fantasy Start Modal'}
        modalType={ModalType.NON_ANIMATED}
        animationOffset={Device.screenHeight}
      >
        <View style={styles.Container}>
          <ReanimatedCustomImage
            source={getImage('ofc_fantasy_screen_left')}
            resizeMode={'stretch'}
            style={[styles.LeftImage, leftImageStyle]}
          />
          <ReanimatedCustomImage
            source={getImage('ofc_fantasy_screen_right')}
            resizeMode={'stretch'}
            style={[styles.RightImage, rightImageStyle]}
          />
          <ReanimatedCustomImage
            source={getImage('ofc_fantasy_screen_center')}
            resizeMode={'stretch'}
            style={[styles.CenterImage, centerImageStyle]}
          />
          {playLottie ? (
            <CustomLottieView
              source={Lotties.OFCFantasy}
              loop={false}
              autoPlay={true}
              style={styles.LottieView}
            />
          ) : null}
        </View>
      </SwipeModal>
    </Portal>
  )
})
