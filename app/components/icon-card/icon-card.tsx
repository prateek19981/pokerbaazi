import * as React from 'react'
import { View } from 'react-native'
import lowerCase from 'lodash/lowerCase'
import get from 'lodash/get'

import { IconCardProps } from './icon-card.props'
import { styles } from './icon-card.styles'
import { solidArtIcons, lineartIcons, cardBack } from './map'

const getIcon = ({ deck, suit, rank }) => {
  const icons = deck === 'lineart' ? lineartIcons : solidArtIcons
  return get(icons, [rank + suit]) || cardBack.back
}

export const IconCard: React.FunctionComponent<IconCardProps> = props => {
  const { deck = 'lineart', suit, rank, style } = props

  const Icon = getIcon({ deck, suit, rank })

  return (
    <View {...props} style={[styles.Container, style]}>
      {Icon ? <Icon fill="black" /> : null}
    </View>
  )
}
