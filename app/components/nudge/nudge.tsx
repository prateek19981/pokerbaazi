import React from 'react'
import { Dimensions, View } from 'react-native'
import { Placeholder, Fade, PlaceholderMedia, PlaceholderLine } from 'rn-placeholder'

import { images, PanGestureHandler, PanGestureHandlerGestureEvent } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'
import { PaymentNudgeTimer } from './payment-nudge-timer'
import { makeStyles } from './nudge.style'
import Animated, { runOnJS, useAnimatedGestureHandler, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

interface NudgeProps {
  icon?: string,
  title: string,
  description: string,
  actionText: string,
  onAction: () => void
  onClose: (swipe?: boolean) => void
  onShowPrevious?: () => void
  containerStyle?: any
  showDismissIcon?: boolean
  actionTextStyle?: any
  paymentStatus?: string
}

enum PAYMENT_STATUS {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed'
}

const AnimtedCustomTouchableOpacity = Animated.createAnimatedComponent(CustomTouchableOpacity)
const { width: SCREEN_WIDTH } = Dimensions.get('window')
const TRANSLATE_X_THRESHOLD = -SCREEN_WIDTH * 0.5

export const Nudge: React.FunctionComponent<NudgeProps> = (props) => {
  const { title, description, actionText, onAction, onClose, onShowPrevious, icon, containerStyle, paymentStatus, /* actionTextStyle */showDismissIcon = true } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const translateX = useSharedValue(0)
  const opacity = useSharedValue(1)

  const panGesture = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onActive: (event) => {
      translateX.value = event.translationX
    },
    onEnd: () => {
      const shouldBeDismissed = translateX.value < TRANSLATE_X_THRESHOLD
      if (shouldBeDismissed) {
        translateX.value = withTiming(-SCREEN_WIDTH)
        runOnJS(onClose)(true)
      } else translateX.value = withTiming(0)

      const showPrevious = translateX.value > TRANSLATE_X_THRESHOLD
      if (showPrevious) {
        translateX.value = withTiming(0)
        runOnJS(onShowPrevious)()
      } else translateX.value = withTiming(-SCREEN_WIDTH)
    },
  })

  const reanimtedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }))

  return (
    <PanGestureHandler onGestureEvent={panGesture}>
      <AnimtedCustomTouchableOpacity style={[styles.NudgeContainer, containerStyle, reanimtedStyle]} onPress={title && onAction} activeOpacity={1}>
        {title ? <View style={styles.NudgeWrapper}>
          <View style={styles.CenteredRow}>
            <CustomImage source={images[icon || 'image_payment_nudge_icon']} style={styles.NudgeImage}/>
          </View>
          <View style={styles.NudgeTextContainer}>
            <CustomText style={styles.PaymentNudgeTitle}>{title}</CustomText>
            <CustomText style={styles.PaymentNudgeDesc}>{description}</CustomText>
          </View>
          <View style={styles.CenteredRow}>
            <View style={styles.RetryButtonContainer}>
              {(paymentStatus === PAYMENT_STATUS.PENDING || paymentStatus === '') && <PaymentNudgeTimer/>}
              {paymentStatus === PAYMENT_STATUS.FAILED && <CustomText style={styles.RetryButtonText}>{actionText}</CustomText>}
            </View>
            { showDismissIcon
              ? <CustomTouchableOpacity style={styles.CloseIcon} onPress={onClose}>
                  <Icon name={'header-cross'} size={12} color={colors.palette.greyA2} />
                </CustomTouchableOpacity>
              : null
            }
          </View>
        </View> : <Placeholder
          Animation={Fade}
          Left={PlaceholderMedia}
          style={styles.PlaceholderStyle}
        >
          <PlaceholderLine width={30} height={8} />
          <PlaceholderLine width={15} height={6} />
        </Placeholder>}
      </AnimtedCustomTouchableOpacity>
    </PanGestureHandler>
  )
}
