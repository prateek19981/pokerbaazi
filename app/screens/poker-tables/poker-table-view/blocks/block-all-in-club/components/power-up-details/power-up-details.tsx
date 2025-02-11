import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react'
import { CustomFastText, CustomImage, CustomReanimatedLinearGradient } from '@components'
import { colors } from '@theme'
import { styles } from './power-up-details.styles'
import { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { POWER_UP_WIDTH } from '../../block-all-in-club.styles'
import { getImage } from '@assets'
import { InitialPowerUpData, IPowerUpData, TimeSlots } from '../../block-all-in-club.props'

export const POWER_UP_DURATION = 1000
const INITIAL_POSITION = -POWER_UP_WIDTH
const FINAL_POSITION = 0

const CONTAINER_GRADIENT_COLORS = [colors.palette.black100B, colors.palette.brown4B]
export const GRADIENT_START = { x: 0.3, y: 0 }
export const GRADIENT_END = { x: 1, y: 0 }

export interface IPowerUpDetailsRef {
  animateTarget: (data: IPowerUpData) => void
  resetAnimation: (hide?: boolean) => void
}

export interface IPowerUpDetailsProps {
  setIsVisible: (visible: boolean) => void
}

export const PowerUpDetails = forwardRef((props: IPowerUpDetailsProps, ref: Ref<IPowerUpDetailsRef>) => {
  const { setIsVisible } = props

  const [targetData, setTargetData] = useState<IPowerUpData>(InitialPowerUpData)
  const translateX = useSharedValue<number>(INITIAL_POSITION)

  const animatedTragetStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }]
  }))

  const animateTarget = (data: IPowerUpData): void => {
    if (targetData.header) {
      translateX.value = withTiming(INITIAL_POSITION, { duration: 0 })
    }
    setTargetData({ header: data.header, message: data.message, slot: data.slot })
    translateX.value = withTiming(FINAL_POSITION, { duration: POWER_UP_DURATION })
  }

  const resetAnimation = (hide: boolean = false): void => {
    translateX.value = withTiming(INITIAL_POSITION, { duration: POWER_UP_DURATION }, finished => {
      if (finished) {
        runOnJS(setTargetData)(InitialPowerUpData)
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
      style={[styles.AllInClubDetails, animatedTragetStyle]}
    >
      <CustomFastText style={styles.TargetHeader}>{targetData.header}</CustomFastText>
      {targetData.message ? <CustomFastText style={
        [
          styles.TargetAction,
          targetData.slot === TimeSlots.SlotDefault && styles.TargetDefault,
          targetData.slot === TimeSlots.Slot30 && styles.Target30Mins,
          [TimeSlots.Slot10, TimeSlots.Slot5].includes(targetData.slot || 4) && styles.TargetOthers
        ]
      }>{targetData.message}</CustomFastText> : null}
      <CustomImage contentFit={'contain'} source={getImage('aic_power_up_info_background')} style={styles.DetailsBackgroundImage} />
    </CustomReanimatedLinearGradient>
  )
})
