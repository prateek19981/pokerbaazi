import * as React from 'react'
import { FunctionComponent } from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { styles } from './buttons.style'

interface InfoButtonProps {
  onPress: any
  style?: object
  label: string
}

export const InfoButton: FunctionComponent<InfoButtonProps> = ({ label, onPress, style }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.RevertButton, style]}>
      <Text style={styles.RevertText}>{label}</Text>
    </TouchableOpacity>
  )
}
