import React, { FunctionComponent, memo } from "react"

import { SliderButtonProps } from "./slider-button.props"
import { AnimationType, CustomPressable, CustomText } from "@components"
import { styles } from "./slider-button.styles"
import { View } from "react-native"

const SliderButtonComponent: FunctionComponent<SliderButtonProps> = (props) => {
  const { title, onPress, customStyle } = props

  return (
      <View style={[styles.SliderButton, customStyle]}>
        <CustomPressable debounceDelay={0} useRn={true} animationType={AnimationType.OPACITY} onPress={onPress} style={styles.SliderButtonPressable}>
          <CustomText style={styles.SliderButtonText}>{title}</CustomText>
        </CustomPressable>
      </View>
  )
}

export const SliderButton = memo(SliderButtonComponent)
