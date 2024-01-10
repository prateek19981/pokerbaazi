import * as React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { colors, darkColors } from '@theme'
import { Icon } from '../../icon'

interface IconFooterProps {
  icon: string
  active?: boolean
  style?: StyleProp<ViewStyle>
  isDarkTheme?: boolean
  size?: number
}

export const IconFooter: React.FunctionComponent<IconFooterProps> = (props) => {
  const { icon, active, style, size = 20, isDarkTheme = false } = props
  const iconName = icon.toLowerCase() + (active ? '-active' : '-inactive')
  const realColors = isDarkTheme ? darkColors : colors

  return (
    <View style={style}>
      {
        iconName
          ? <Icon
            name={iconName}
            size={size}
            color={
              active
                ? realColors.bottomTabNavigatorIconColorActive
                : realColors.bottomTabNavigatorIconColorInactive
            }
          />
          : null
      }
    </View>
  )
}
