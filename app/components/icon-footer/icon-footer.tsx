import * as React from 'react'
import { View } from 'react-native'

import { IconFooterProps } from './icon-footer.props'
import { icons } from './icon-footer.styles'

export const IconFooter: React.FunctionComponent<IconFooterProps> = (props) => {
  const { icon, active, style } = props

  const Icon = icons[icon.toLowerCase() + (active ? '-active' : '-inactive')]

  return (
    <View {...props} style={style}>
      {Icon ? <Icon/> : null}
    </View>
  )
}
