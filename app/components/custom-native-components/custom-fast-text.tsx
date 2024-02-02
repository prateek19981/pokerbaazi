import React from 'react'
import { Text } from 'react-native-fast-text'

Text.defaultProps = Text.defaultProps || {}
Text.defaultProps.maxFontSizeMultiplier = 1
Text.defaultProps.allowFontScaling = false

export const CustomFastText = Text
