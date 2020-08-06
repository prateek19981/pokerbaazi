import * as React from 'react'
import { Image, StyleProp, StyleSheet, TouchableOpacity, ImageStyle, ViewStyle } from 'react-native'

const icons = {
  'avatar-1': require('./assets/avatar-1.png'),
  'avatar-2': require('./assets/avatar-2.png'),
  'avatar-3': require('./assets/avatar-3.png'),
  'avatar-4': require('./assets/avatar-4.png'),
  'avatar-5': require('./assets/avatar-5.png'),
  'avatar-6': require('./assets/avatar-6.png'),
  'avatar-7': require('./assets/avatar-7.png'),
  'avatar-8': require('./assets/avatar-8.png'),
}

interface AvatarIconProps {
  icon: string
  style?: StyleProp<ImageStyle>
  activeOpacity?: number,
  onPress?: () => void
}

const styles = StyleSheet.create({
  Container: {
    width: 32,
    height: 32,
  } as ViewStyle,
  Avatar: {
    width: '100%',
    height: '100%',
  } as ImageStyle,
})

export const AvatarIcon: React.FunctionComponent<AvatarIconProps> = (props) => {
  const { icon, style, activeOpacity = 0.6 } = props

  const Icon = icons[icon.toLowerCase()]

  return (
    <TouchableOpacity {...props} style={[styles.Container, style]} activeOpacity={activeOpacity}>
      {Icon ? <Image style={styles.Avatar} source={Icon}/> : null}
    </TouchableOpacity>
  )
}
