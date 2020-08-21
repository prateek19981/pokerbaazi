import * as React from 'react'
import { View } from 'react-native'
import lowerCase from 'lodash/lowerCase'
import get from 'lodash/get'

import { IconCardProps } from './icon-card.props'
import { styles } from './icon-card.styles'
import { icons } from './map'

const getIcon = ({ deck, suit, value }) => (
  get(icons, [deck, suit, value].map(el => lowerCase(el))) ||
  icons.back
)

export const IconCard: React.FunctionComponent<IconCardProps> = (props) => {
  const { deck = 'lineart', suit, value, style } = props

  const Icon = getIcon({ deck, suit, value })

  return (
    <View
      {...props}
      style={[styles.Container, style]}
    >
      {Icon ? (
        <Icon fill="black" />
      ) : null}
    </View>
  )
}
