import React from 'react'
import { View } from 'react-native'
import { storiesOf } from '@storybook/react-native'

import { PieChart } from '@components'
import { translate } from '@translate'
import { colors } from '@theme'

import { Story, UseCase } from '../../views'
import { styles } from './pie-chart.styles'

storiesOf('Pie Chart', module).add('Pie Chart', () => {

  const chartData = [
    {
      label: translate('pokerTable.onSB'),
      valueInPercent: 10,
      color: colors.palette.green8B,
    },
    {
      label: translate('pokerTable.onBB'),
      valueInPercent: 20,
      color: colors.palette.orange43,
    },
    {
      label: translate('pokerTable.others'),
      valueInPercent: 70,
      color: colors.palette.red4E
    },
  ]

  return (
    <View>

      <Story>
        <UseCase text={'Should render normal pie chart'} style={styles.Container}>
          <PieChart
            type={'normal'}
            radius={80}
            strokeWidth={60}
            gaugeText={'Pie Chart'}
            segmentPercents={chartData.map(item => item.valueInPercent)}
            segmentColors={chartData.map(item => item.color)}
          />
        </UseCase>
        <UseCase text={'Should render advance pie chart'} style={styles.Container}>
          <PieChart
            type={'advance'}
            radius={80}
            strokeWidth={40}
            zoomFactor={50}
            segmentPercents={chartData.map(item => item.valueInPercent)}
            segmentColors={chartData.map(item => item.color)}
          />
        </UseCase>
      </Story>
    </View>
  )
})
