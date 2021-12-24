import * as React from 'react'
import { View } from 'react-native'

import { IconFooterProps } from './icon-footer.props'
import { colors, Icon } from '@theme'

export const IconFooter: React.FunctionComponent<IconFooterProps> = (props) => {
  const { icon, active, style, isDarkTheme = false } = props
  const iconName = icon.toLowerCase() + (active ? '-active' : '-inactive')

  return (
    <View {...props} style={style}>
      {
        iconName
          ? <Icon
            name={iconName}
            size={20}
            color={
              active
                ? isDarkTheme ? colors.palette.white : colors.palette.blue04
                : isDarkTheme ? colors.palette.gray : colors.palette.gray
            }
          />
          : null
      }
    </View>
  )
}
