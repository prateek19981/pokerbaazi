import React from 'react'
import { View } from 'react-native'
import { styles } from './custom-touchable-button.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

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
      <CustomTouchableOpacity style={styles.TriggerButton} onPress={onPress} disabled={disabled}>
        {children}
      </CustomTouchableOpacity>
    </View>
  )
}
