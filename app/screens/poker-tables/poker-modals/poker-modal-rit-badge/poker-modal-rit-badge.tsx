import { CustomView, ReanimatedCustomImage } from '@components'
import React, { JSX, forwardRef, Ref, useEffect, useImperativeHandle, useState } from 'react'
import { styles } from './poker-modal-rit-badge.styles'
import { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { getImage } from '@assets'
import { animateTiming } from '@utils'
import { RitAnimationBadgeProps, RITType, RitAnimationRef, AnimationConfig } from './poker-modal-rit-badge.props'

const TIMELINE = {
  START: 0,
  SCALE: 50,
  STAY: 3000,
  FADE: 3200
}

const InputRange = [TIMELINE.START, TIMELINE.SCALE, TIMELINE.STAY, TIMELINE.FADE]
const ScaleRange = [7, 1, 1, 1]
const OpacityRange = [7, 1, 1, 0]

const InitialConfig = {
  type: RITType.RIT,
  visible: false
}

const RitAnimationBadge = (props: RitAnimationBadgeProps): JSX.Element => {
  const { type, onHide } = props

  const animatedValue = useSharedValue(0)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(animatedValue.value, InputRange, ScaleRange, Extrapolation.CLAMP) }],
    opacity: interpolate(animatedValue.value, InputRange, OpacityRange, Extrapolation.CLAMP)
  }))

  useEffect(() => {
    animatedValue.value = 0
    animateTiming(animatedValue, TIMELINE.FADE, { duration: TIMELINE.FADE }, (finished: boolean) => {
      if (finished) {
        onHide()
      }
    })
  }, [animatedValue, onHide, type])

  return (
    <CustomView pointerEvents="none" style={styles.Container}>
      {type === RITType.RIT
        ? (
          <ReanimatedCustomImage
            contentFit={'contain'}
            source={getImage('image_rit_badge')}
            style={[styles.RitAnimation, animatedStyle]}
          />
        )
        : (
          <ReanimatedCustomImage
            contentFit={'contain'}
            source={getImage('image_rit_plus_one_badge')}
            style={[styles.RitAnimation, animatedStyle]}
          />
        )}
    </CustomView>
  )
}

export const PokerModalRitBadge = forwardRef((props, ref: Ref<RitAnimationRef>) => {
  const [config, setConfig] = useState<AnimationConfig>(InitialConfig)

  const show = (RitType: RITType): void => {
    setConfig({ visible: true, type: RitType })
  }

  const hide = (): void => {
    if (config.visible) {
      setConfig(InitialConfig)
    }
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!config.visible) return null

  return <RitAnimationBadge type={config.type} onHide={hide} />
})

PokerModalRitBadge.displayName = 'PokerModalRitBadge'
