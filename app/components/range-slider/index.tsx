import React, { ForwardedRef, forwardRef, memo } from 'react'
import { RangeSliderReanimated, RangeSliderReanimatedProps, RangeSliderReanimatedRef } from './range-slider.reanimated/range-slider.reanimated'
import { RangeSliderAnimated } from './range-slider'
import { RangeSliderAnimatedProps } from './range-slider.props'

export enum SliderType {
  REANIMATED = 'reanimated',
  ANIMATED = 'animated',
}

export const RangeSlider = memo(
  forwardRef((props: RangeSliderReanimatedProps | RangeSliderAnimatedProps, ref: ForwardedRef<RangeSliderReanimatedRef>) => {
    const { sliderType = SliderType.ANIMATED } = props

    if (sliderType === SliderType.ANIMATED) {
      return <RangeSliderAnimated {...props} ref={ref} />
    } else {
      return <RangeSliderReanimated {...props} ref={ref} />
    }
  })
)

export type { RangeSliderReanimatedRef }
