import React, { useCallback, useEffect } from 'react'
import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import UpiWhiteIcon from './assets/upi.svg'
import UpiBlackIcon from './assets/upi-black.svg'
import NewTagicon from './assets/new-tag-icon.svg'
import { useTheme } from '@theme'
import { makeStyles } from './link-upi-tile.styles'
import { ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming, withRepeat } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'
import { UnderVerificationBadge } from '../under-verification-badge'

const ANIMATION_WIDTH = Device.screenWidth + 60
export const LinkUpiTile = ({
  containerStyle = {},
  onActionPress,
  animated = false,
  UpiIconContainerStyle = {},
  iconWidth,
  isUnderVerification = false,
  RenderContent,
}: {
  containerStyle?: ViewStyle
  onActionPress: () => void
  animated?: boolean
  UpiIconContainerStyle?: ViewStyle
  iconWidth?: number
  isUnderVerification?: boolean
  RenderContent?: React.ReactNode
}) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const width = useSharedValue(ANIMATION_WIDTH, true)

  const animateStyle = useAnimatedStyle(() => {
    return {
      height: '180%',
      width: width.value,
      position: 'absolute',
      alignItems: 'flex-end',
      overflow: 'hidden',
    }
  })

  const animateAgain = useCallback(() => {
    'worklet'
    width.value = 0
    width.value = withRepeat(withTiming(ANIMATION_WIDTH, { duration: 1000 }), 3)
  }, [])

  useEffect(() => {
    animateAgain()
  }, [])

  const SlideAnimation = useCallback(() => {
    return (
      <Animated.View style={animateStyle}>
        <CustomView style={styles.SlideAnimation}></CustomView>
      </Animated.View>
    )
  }, [])

  const upiIconWith = iconWidth ? { width: iconWidth } : {}
  return (
    <CustomView style={[styles.Container, containerStyle]}>
      {animated && <SlideAnimation />}

      <CustomView style={styles.FlexDirectionRow}>
        <CustomView style={[styles.UpiIconContainer, UpiIconContainerStyle]}>
          {isDark ? <UpiWhiteIcon {...upiIconWith} /> : <UpiBlackIcon {...upiIconWith} />}
        </CustomView>
        {isUnderVerification && RenderContent ? (
          <CustomView style={styles.UpiHeadingContainer}>
            {RenderContent}
          </CustomView>
        ) : (
          <CustomView style={styles.UpiHeadingContainer}>
            <CustomView style={styles.FlexDirectionRow}>
              <CustomText style={styles.UpiTitle}>{'UPI Withdrawals '}</CustomText>
              <NewTagicon />
            </CustomView>
            <CustomView style={styles.FlexDirectionRow}>
              <CustomText style={styles.UpiSubTitle}>{'Up to ₹1Lakh per transaction'}</CustomText>
            </CustomView>
          </CustomView>
        )}
      </CustomView>
      {isUnderVerification ? (
        <UnderVerificationBadge />
      ) : (
        <CustomTouchableOpacity onPress={onActionPress} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} style={styles.CenteredRow}>
          <CustomText style={styles.ChangeText}>Link UPI</CustomText>
        </CustomTouchableOpacity>
      )}
    </CustomView>
  )
}
