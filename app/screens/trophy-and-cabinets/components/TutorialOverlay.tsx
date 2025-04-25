import { CustomText, CustomView } from '@components'
import { colors, fonts } from '@theme'
import React from 'react'
import { Easing, FadeIn, FadeOut } from 'react-native-reanimated'
import Svg, { Defs, Mask, Rect, RadialGradient, Stop } from 'react-native-svg'
import Animated from 'react-native-reanimated'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { ArrowLottiePlayer } from './TutorialLotties'
import { HEADER_HEIGHT } from '@constants'

const styles = StyleSheet.create({
  ContainerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -HEADER_HEIGHT,
    bottom: 0,
    right: 0,
    left: 0,
    zIndex: 30
  },
  HeadingContainer: {
    position: 'absolute',
    zIndex: 50,
    bottom: Device.verticalScale(60)
  },
  Heading: {
    fontSize: 24,
    color: colors.palette.orangeFF8B,
    fontFamily: fonts.bold
  },
  ArrowLottieContainer: {
    top: HEADER_HEIGHT + 0.3 * Device.screenHeight,
    position: 'absolute'
  }
})
const CABINET_RADIAL_BLUR_RADIUS = 120
const CAROUSEL_RADIAL_BLUR_RADIUS = 100

/**
 * Static semi transparent background layer for tutorial
 * approach: made two blur component with the help of svg mask.
 * determinded the position of blur center from top and from bottom respectively , for responsivity.
 * the header text is placed as a percent of screen height
 */
export const TutorialOverlay: React.FC = () => (
  <Animated.View
    pointerEvents={'none'}
    entering={FadeIn.duration(300)}
    exiting={FadeOut.easing(Easing.linear)}
    style={styles.ContainerStyle}
  >
    <Svg width="100%" height="100%">
      <Defs>
        <RadialGradient id="gradientBlur" cx="50%" cy="35%" r={CABINET_RADIAL_BLUR_RADIUS} gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="black" stopOpacity="0" />
          <Stop offset="60%" stopColor="black" stopOpacity="0.7" />
          <Stop offset="100%" stopColor="white" stopOpacity="1" />
        </RadialGradient>
        <RadialGradient
          id="gradientBlur2"
          cx="50%"
          cy={Device.screenHeight - Device.horizontalScale(200)} // get location of transparent blur from bottom respectively.
          r={CAROUSEL_RADIAL_BLUR_RADIUS}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset="0%" stopColor="black" stopOpacity="0" />
          <Stop offset="60%" stopColor="black" stopOpacity="0.7" />
          <Stop offset="100%" stopColor="white" stopOpacity="1" />
        </RadialGradient>
        <Mask id="gradientMask">
          <Rect x="0" y="0" width="100%" height="50%" fill="url(#gradientBlur)" />
          <Rect x="0" y="50%" width="100%" height="50%" fill="url(#gradientBlur2)" />
        </Mask>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill="black" fillOpacity={0.7} mask="url(#gradientMask)" />
    </Svg>

    <CustomView  pointerEvents={'none'} style={styles.ArrowLottieContainer}>
      <ArrowLottiePlayer />
    </CustomView>

    <CustomView pointerEvents={'none'} style={styles.HeadingContainer}>
      <CustomText style={styles.Heading}>HOLD TO DRAG & DROP</CustomText>
    </CustomView>
  </Animated.View>
)
