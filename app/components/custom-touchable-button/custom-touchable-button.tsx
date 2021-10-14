import { config } from '@config'
import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { styles } from './custom-touchable-button.styles'

interface CustomTouchableButtonProps {
  children: React.ReactNode
  viewStyle?: object
  onPress?: (event?) => void
  disabled?: boolean
}

export const CustomTouchableButton: React.FC<CustomTouchableButtonProps> = props => {
  const { children, viewStyle, onPress, disabled } = props
  return (
    <View style={viewStyle ? [viewStyle, styles.ButtonContainer] : [styles.ButtonContainer]}>
      <TouchableOpacity
        activeOpacity={config.BUTTON_ACTIVE_OPACITY}
        style={styles.TriggerButton}
        onPress={onPress}
        disabled={disabled}
      >
        {children}
      </TouchableOpacity>
    </View>
  )
}
