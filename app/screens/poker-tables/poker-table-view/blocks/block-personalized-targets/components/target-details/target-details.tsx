import React, { forwardRef, JSX, Ref, useImperativeHandle, useState } from 'react'
import { CustomFastText, CustomReanimatedLinearGradient } from '@components'
import { colors } from '@theme'
import { styles } from './target-details.styles'
import { InitialTargetData, ITargetData } from '../../block-personalized-targets.props'
import { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { TARGET_WIDTH } from '../../block-personalized-targets.styles'
import MaskedView from '@react-native-masked-view/masked-view'
import LinearGradient from 'react-native-linear-gradient'
import { StyleProp, TextStyle } from 'react-native'

export const TARGET_DURATION = 1000
const INITIAL_POSITION = -TARGET_WIDTH

const CONTAINER_GRADIENT_COLORS = [colors.palette.blue48, colors.palette.black0B0]
export const GRADIENT_START = { x: 0, y: 0 }
export const GRADIENT_END = { x: 1, y: 0 }
export const GRADIENT_COLORS_OFC = [colors.palette.orangeFFF, colors.palette.yellowE28]
const GRADIENT_COLORS = [colors.palette.yellowE28, colors.palette.orangeFFF]

interface IGradientText {
  children: string
  style: StyleProp<TextStyle>
}

const GradientText = (props: IGradientText): JSX.Element => (
  <MaskedView maskElement={<CustomFastText {...props} />}>
    <LinearGradient colors={GRADIENT_COLORS} start={GRADIENT_START} end={GRADIENT_END}>
      <CustomFastText numberOfLines={1} {...props} style={[props.style, styles.GradientText]} />
    </LinearGradient>
  </MaskedView>
)

export interface ITargetDetailsRef {
  animateTarget: (data: ITargetData) => void
  resetAnimation: (hide?: boolean) => void
}

export interface ITargetDetailsProps {
  setIsVisible: (visible: boolean) => void
}

export const TargetDetails = forwardRef((props: ITargetDetailsProps, ref: Ref<ITargetDetailsRef>) => {
  const { setIsVisible } = props

  const [targetData, setTargetData] = useState<ITargetData>(InitialTargetData)
  const translateX = useSharedValue<number>(INITIAL_POSITION)

  const animatedTragetStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }]
  }))

  const animateTarget = (data: ITargetData): void => {
    if (targetData.header) {
      translateX.value = withTiming(INITIAL_POSITION, { duration: 0 })
    }
    setTargetData({ header: data.header, message: data.message, achieved: data.achieved })
    translateX.value = withTiming(0, { duration: TARGET_DURATION })
  }

  const resetAnimation = (hide: boolean = false): void => {
    translateX.value = withTiming(INITIAL_POSITION, { duration: TARGET_DURATION }, finished => {
      if (finished) {
        runOnJS(setTargetData)(InitialTargetData)
        hide && runOnJS(setIsVisible)(false)
      }
    })
  }

  useImperativeHandle(ref, () => ({ animateTarget, resetAnimation }))

  if (!targetData.header) {
    return null
  }

  return (
    <CustomReanimatedLinearGradient
      start={GRADIENT_START}
      end={GRADIENT_END}
      colors={CONTAINER_GRADIENT_COLORS}
      style={[styles.PersonalizedTargetsDetails, animatedTragetStyle]}
    >
      {targetData.achieved
        ? (
          <GradientText style={styles.TargetHeader}>{targetData.header}</GradientText>
        )
        : (
          <CustomFastText numberOfLines={1} style={styles.TargetHeader}>{targetData.header}</CustomFastText>
        )}
      {targetData.message ? <CustomFastText style={styles.TargetAction}>{targetData.message + ' >'}</CustomFastText> : null}
    </CustomReanimatedLinearGradient>
  )
})
