import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { PieChart } from '../../../app/components/pie-chart/pie-chart'
import { View } from 'react-native'
import { colors } from '../../../app/theme'

declare const module

storiesOf('Poker Story', module).add('Pie-chart', () => (
  <Story>
    <UseCase text="Pie-chart">
      <View style={{ backgroundColor: colors.palette.grey, alignItems: 'center' }}>
        <PieChart
          segmentPercents={[10, 20, 30, 40]}
          strokeWidth={20}
          segmentColors={[colors.palette.green8B, colors.palette.red4E, colors.palette.orange43, colors.palette.black]}
        />
      </View>
    </UseCase>
  </Story>
))
