import * as React from 'react'
import { View } from 'react-native'

import { IconFooterProps } from './icon-footer.props'
import { colors, Icon, useTheme } from '@theme'

export const IconFooter: React.FunctionComponent<IconFooterProps> = (props) => {
  const { icon, active, style } = props
  const iconName = icon.toLowerCase() + (active ? '-active' : '-inactive')
  const { colors } = useTheme()

  return (
    <View {...props} style={style}>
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
