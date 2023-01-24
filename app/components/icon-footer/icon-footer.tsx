import * as React from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'

import { Icon } from '../icon'

import { IconFooterProps } from './icon-footer.props'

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
