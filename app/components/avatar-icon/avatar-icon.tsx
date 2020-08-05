import * as React from 'react'
import { StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native'

const icons = {
  'avatar-1': require('./assets/avatar-1').default,
  'avatar-2': require('./assets/avatar-2').default,
  'avatar-3': require('./assets/avatar-3').default,
  'avatar-4': require('./assets/avatar-4').default,
}

interface AvatarIconProps {
  icon: string
  style?: StyleProp<ViewStyle>
  onPress?: () => void
}

const styles = StyleSheet.create({
  Container: {
    width: 28,
    height: 28,
  } as ViewStyle,
})

export const AvatarIcon: React.FunctionComponent<AvatarIconProps> = (props) => {
  const { icon, style } = props

  const Icon = icons[icon.toLowerCase()]

  return (
    <TouchableOpacity {...props} style={[styles.Container, style]} activeOpacity={0.6}>
      {Icon ? <Icon/> : null}
    </TouchableOpacity>
  )
}
