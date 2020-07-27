import * as React from 'react'
import { StyleProp, ViewStyle, View } from 'react-native'

const icons = {
  'home-active': require('./assets/home-active.svg').default,
  'home-inactive': require('./assets/home-inactive.svg').default,
  'rewards-active': require('./assets/rewards-active.svg').default,
  'rewards-inactive': require('./assets/rewards-inactive.svg').default,
  'explore-active': require('./assets/explore-active.svg').default,
  'explore-inactive': require('./assets/explore-inactive.svg').default,
  'cashier-active': require('./assets/cashier-active.svg').default,
  'cashier-inactive': require('./assets/cashier-inactive.svg').default,
  'more-active': require('./assets/more-active.svg').default,
  'more-inactive': require('./assets/more-inactive.svg').default,
}

interface FooterIconProps {
  icon: string
  active?: boolean
  style?: StyleProp<ViewStyle>
}

export const FooterIcon: React.FunctionComponent<FooterIconProps> = (props) => {
  const { icon, active, style } = props

  const Icon = icons[icon.toLowerCase() + (active ? '-active' : '-inactive')]

  return (
    <View {...props} style={style}>
      {Icon ? <Icon/> : null}
    </View>
  )
}
