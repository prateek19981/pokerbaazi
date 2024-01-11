import React, { Fragment, memo } from 'react'
import { StatsInfo, StatsRowProps } from './stats-row.props'
import { CustomFastText, CustomTouchableOpacity } from '@components'
import { styles } from './stats-row.styles'
import { View } from 'react-native'
import { InfoField } from '../info-field'

export const StatsRow = memo((props: StatsRowProps) => {

  const { onInfoIconPress, statsData } = props

  return (
    <Fragment>
      <View style={styles.HorizontalLine} />
      <View style={styles.SecondRowStatView}>
        {
          StatsInfo.map((item) => {
            const value = statsData ? statsData[item.key] || 0 : 0
            return (
              <Fragment key={item.title}>
                <CustomTouchableOpacity
                  style={styles.SeparateStatView}
                  key={item.title}
                  onPress={() => { onInfoIconPress(item.title) }}
                >
                  <CustomFastText style={styles.PercentageText}>{`${value}%`}</CustomFastText>
                  <InfoField fieldName={item.title} />
                </CustomTouchableOpacity>
                {item.hasSeparator ? <View style={styles.Separator} /> : null}
              </Fragment>
            )
          })
        }
      </View>
    </Fragment>
  )
})
