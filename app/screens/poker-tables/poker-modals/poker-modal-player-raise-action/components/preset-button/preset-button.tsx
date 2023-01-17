import React, { FunctionComponent, memo } from "react"

import { PresetButtonProps } from "./preset-button.props"
import { AnimationType, CustomPressable, CustomText } from "@components"
import { styles } from "./preset-button.styles"

const PresetButtonComponent: FunctionComponent<PresetButtonProps> = (props) => {
  const { title, onPress, disabled } = props

  return (
    <CustomPressable
      useRn={true}
      animationType={AnimationType.OPACITY}
      style={[styles.ButtonCommon, disabled && styles.ButtonRaiseCommonDisabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <CustomText style={styles.TableButtonTitle}>{title}</CustomText>
    </CustomPressable>
  )
}

export const PresetButton = memo(PresetButtonComponent)
