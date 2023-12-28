import React, { FunctionComponent, memo } from 'react'

import { PresetButtonProps } from './preset-button.props'
import { CustomText, CustomTouchableOpacity } from '@components'
import { styles } from './preset-button.styles'

const PresetButtonComponent: FunctionComponent<PresetButtonProps> = (props) => {
  const { title, onPress, disabled } = props

  return (
    <CustomTouchableOpacity
      style={[styles.ButtonCommon, disabled && styles.ButtonRaiseCommonDisabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <CustomText style={styles.TableButtonTitle}>{title}</CustomText>
    </CustomTouchableOpacity>
  )
}

export const PresetButton = memo(PresetButtonComponent)
