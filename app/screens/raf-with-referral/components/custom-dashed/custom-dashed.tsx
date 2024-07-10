import React from 'react'
import { Dimensions } from 'react-native'
import Svg, { G, Rect } from 'react-native-svg'

import { CustomDashedProps } from './custom-dashed.props'

export const CustomDashed: React.FunctionComponent<CustomDashedProps> = (props: CustomDashedProps) => {
  const { bgColor, width = Dimensions.get('screen').width } = props
  const spacing = 8

  const dashes = new Array(Math.floor(width / spacing)).fill(null)

  return (
    <Svg height="2" width="100%">
      <G>
        {dashes.map((_, index) => (
          <Rect
            key={index}
            x="1"
            y="1"
            width="5"
            height="1"
            fill={bgColor}
            translateX={spacing * index}
          />
        ))}
      </G>
    </Svg>
  )
}
