import * as React from 'react'
import { View } from 'react-native'

import { IconFooterProps } from './icon-footer.props'
import { colors, Icon } from '@theme'

export const IconFooter: React.FunctionComponent<IconFooterProps> = (props) => {
  const { icon, active, style } = props
  // const Icon = icons[icon.toLowerCase() + (active ? '-active' : '-inactive')]

  const IconName = icon.toLowerCase() + (active ? '-active' : '-inactive')

  return (
    <View {...props} style={style}>
      {IconName ? <Icon name={IconName} size={20} color={active ? colors.palette.blue04 : colors.palette.gray}/> : null}
    </View>
  )
}
