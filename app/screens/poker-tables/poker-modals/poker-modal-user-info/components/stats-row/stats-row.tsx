import React, { Fragment, memo } from 'react'
import { CustomFastText, CustomTouchableOpacity } from '@components'
import { styles } from './stats-row.styles'
import { View } from 'react-native'
import { InfoField } from '../info-field/info-field'
import { ShotsGameStatsInterface } from '@services'

interface StatsRowProps {
  onInfoIconPress: FunctionType
  statsData: ShotsGameStatsInterface
}

const StatsInfo = [
  { title: 'VPIP', key: 'vpip', hasSeparator: true },
  { title: 'PFR', key: 'pfr', hasSeparator: true },
  { title: '3-Bet', key: 'threeBet', hasSeparator: true },
  { title: 'Fold to 3-Bet', key: 'foldToThreeBet', hasSeparator: false },
  { title: 'C-Bet', key: 'cbet', hasSeparator: true },
  { title: 'Fold to C-Bet', key: 'foldToCbet', hasSeparator: true },
  { title: 'Steal', key: 'steal', hasSeparator: true },
  { title: 'Check/Raise', key: 'checkRaise', hasSeparator: false }
]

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
