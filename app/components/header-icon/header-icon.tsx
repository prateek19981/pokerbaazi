import * as React from 'react'
import { StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native'

const icons = {
  'back': require('./assets/back.svg').default,
  'more': require('./assets/more.svg').default,
  'notification': require('./assets/notification.svg').default,
  'question': require('./assets/question.svg').default,
  'wallet': require('./assets/wallet.svg').default,
}

interface HeaderIconProps {
  icon: string
  style?: StyleProp<ViewStyle>
  disabled?: boolean
  onPress?(): void
}

const styles = StyleSheet.create({

  Container: {
    width: 20,
    height: 20,
  } as ViewStyle,

})

export const HeaderIcon: React.FunctionComponent<HeaderIconProps> = (props) => {
  const { icon, style, disabled, onPress } = props

  const Icon = icons[icon.toLowerCase()]

  return (
    <TouchableOpacity
      {...props}
      disabled={!onPress || disabled}
      onPress={onPress}
      style={[styles.Container, style]}
      activeOpacity={0.6}
    >
      {Icon ? <Icon/> : null}
    </TouchableOpacity>
  )
}
