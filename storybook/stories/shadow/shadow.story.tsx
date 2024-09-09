import React, { JSX, useState } from 'react'
import { View } from 'react-native'
import { Slider } from '@rneui/base'

import { CustomFastText } from '@components'
import { getShadowStyle } from '@theme'

import { Story, UseCase } from '../../views'
import { styles } from './shadow.styles.ts'

export const ShadowStory = (): JSX.Element => {

  const [elevation, setElevation] = useState<number>(12)

  return (
    <Story isScrollable={false}>
      <UseCase text={'Should render normal pie chart'} style={styles.Container}>
        <CustomFastText style={styles.Title}>DEPTH - {elevation}</CustomFastText>

        <View style={[styles.ShadowStyle, getShadowStyle(elevation)]}/>

        <Slider
          value={elevation}
          style={styles.SliderStyle}
          minimumValue={0}
          maximumValue={24}
          step={1}
          onValueChange={(value) => setElevation(value)}
        />
      </UseCase>
    </Story>
  )
}
