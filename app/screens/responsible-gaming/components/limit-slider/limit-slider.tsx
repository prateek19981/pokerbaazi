import { formatNumber } from '@baazi-games/js-common-utils'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomText, CustomView, RangeSlider, SliderType } from '@components'
import { useTheme } from '@theme'
import React, { forwardRef, memo, Ref } from 'react'
import { RangeSliderReanimatedRef } from '../../../../components/range-slider/range-slider.reanimated/range-slider.reanimated'
import { makeStyles } from './limit-slider.styles'
import { MIN_PER_DAY_AMOUNT } from '@constants'

export interface ILimitSlider {
  handleSlider: FunctionType
  maxValue: number
}

const LimitSlider = memo(
  forwardRef((props: ILimitSlider, ref: Ref<RangeSliderReanimatedRef>) => {
    const { handleSlider, maxValue } = props
    const { colors } = useTheme()
    const styles = makeStyles(colors)

    return (
      <CustomView style={styles.SliderContainer}>
        <RangeSlider
          ref={ref}
          min={MIN_PER_DAY_AMOUNT}
          max={maxValue}
          step={parseInt((maxValue / 20).toString())}
          sliderWidth={Device.screenWidth - 74}
          customSliderFrontStyle={styles.SliderActiveBar}
          onValueChange={handleSlider}
          sliderType={SliderType.REANIMATED}
          maxThumb={'rg_thumb_icon'}
          thumbWidth={30}
          thumbHeight={30}
          barHeight={4}
          debounceDelay={100}
          containerStyle={styles.SliderContainerStyle}
          customThumbStyle={styles.SliderThumbStyle}
        />
        <CustomView style={styles.SliderLimitView}>
          <CustomText style={styles.SliderLimit}>{`₹${formatNumber(MIN_PER_DAY_AMOUNT)}`}</CustomText>
          <CustomText style={styles.SliderLimit}>{`₹${formatNumber(maxValue)}`}</CustomText>
        </CustomView>
      </CustomView>
    )
  })
)

export default LimitSlider
