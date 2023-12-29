import * as React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { useTheme } from '@theme'
import { Icon } from '../../icon'

interface IconFooterProps {
  icon: string
  active?: boolean
  style?: StyleProp<ViewStyle>
  isDarkTheme?: boolean
}

export const IconFooter: React.FunctionComponent<IconFooterProps> = (props) => {
  const { icon, active, style } = props
  const iconName = icon.toLowerCase() + (active ? '-active' : '-inactive')
  const { colors } = useTheme()

  return (
    <View style={style}>
      {
        iconName
          ? <Icon
            name={iconName}
            size={20}
            color={
              active
                ? colors.bottomTabNavigatorIconColorActive
                : colors.bottomTabNavigatorIconColorInactive
            }
          />
          : null
      }
    </View>
  )
}
