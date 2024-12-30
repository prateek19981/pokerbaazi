import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react'
import { CustomFastText, CustomLinearGradient, CustomView } from '@components'
import { styles } from './target-details-ofc.styles'
import { InitialTargetData, ITargetData } from '../../block-personalized-targets.props'
import Reanimated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated'
import { GRADIENT_COLORS_OFC, GRADIENT_END, GRADIENT_START } from '../target-details/target-details'

export const TARGET_DURATION = 500
const INITIAL_SCALE = 0

export interface ITargetDetailsOFCRef {
  animateTarget: (data: ITargetData) => void
  resetAnimation: (hide?: boolean) => void
}

export interface ITargetDetailsOFCProps {
  setIsVisible: (visible: boolean) => void
  setIsTargetActive: (active: boolean) => void
}

export const TargetDetailsOFC = forwardRef((props: ITargetDetailsOFCProps, ref: Ref<ITargetDetailsOFCRef>) => {
  const { setIsVisible, setIsTargetActive } = props

  const [targetData, setTargetData] = useState<ITargetData>(InitialTargetData)
  const scale = useSharedValue<number>(INITIAL_SCALE)

  const animatedTragetStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }))

  const animateTarget = (data: ITargetData): void => {
    if (targetData.header) {
      scale.value = withTiming(INITIAL_SCALE, { duration: 0 })
    }
    setTargetData({ header: data.header, message: data.message, achieved: data.achieved })
    scale.value = withSpring(1, { duration: TARGET_DURATION })
  }

  const resetAnimation = (hide: boolean = false): void => {
    console.log('resetAnimation', hide)
    scale.value = withTiming(INITIAL_SCALE, { duration: TARGET_DURATION }, finished => {
      if (finished) {
        runOnJS(setTargetData)(InitialTargetData)
        // runOnJS(setIsTargetActive)(false)
        hide && runOnJS(setIsVisible)(false)
      }
    })
  }

  useImperativeHandle(ref, () => ({ animateTarget, resetAnimation }))
  console.log(targetData)
  if (!targetData.header) {
    return null
  }

  return (
    <Reanimated.View style={[styles.ContainerPersonalizedTargetsOFC, animatedTragetStyle]}>
      <CustomLinearGradient
        start={GRADIENT_START}
        end={GRADIENT_END}
        colors={GRADIENT_COLORS_OFC}
        style={styles.BlockPersonalizedTargetsOFC}
      >
        <CustomView style={styles.PersonalizedTargetsDetailsOFC}>
          {targetData.header ? <CustomFastText numberOfLines={1} style={styles.TargetHeader}>{targetData.header}</CustomFastText> : null}
          {targetData.message ? <CustomFastText style={[styles.TargetHeader, styles.TargetAction]}>{targetData.message + ' >'}</CustomFastText> : null}
          <>
            <CustomView style={styles.Triangle} />
            <CustomView style={[styles.Triangle, styles.SmallTriangle]} />
          </>
        </CustomView>
      </CustomLinearGradient>
    </Reanimated.View>
  )
})
