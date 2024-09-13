import React, { FC, memo } from 'react'
import { CustomFastText, CustomTouchableOpacity, onPressStatsInfo, StatKeysType } from '@components'
import { styles } from './stats-row.styles'
import { View } from 'react-native'
import { InfoField } from '../info-field/info-field'
import { ShotsGameStatsInterface, SHOTS_GAME_STATS_GAME_TYPE } from '@services'

interface IStatsInfo {
  title: string
  itemKey: StatKeysType
  key: string
  hasSeparator: boolean
}

interface StatsRowProps {
  statsData: ShotsGameStatsInterface
}

interface StatsItemProps {
  statsData: ShotsGameStatsInterface
  item: IStatsInfo
}

const StatsInfoFirstRow: IStatsInfo[] = [
  { title: 'VPIP', itemKey: StatKeysType.VPIP, key: 'vpip', hasSeparator: true },
  { title: 'PFR', itemKey: StatKeysType.PFR, key: 'pfr', hasSeparator: true },
  { title: '3-Bet', itemKey: StatKeysType.TBET, key: 'threeBet', hasSeparator: true },
  { title: 'Fold to 3-Bet', itemKey: StatKeysType.FTTBET, key: 'foldToThreeBet', hasSeparator: false }
]
const StatsInfoSecondRow: IStatsInfo[] = [
  { title: 'C-Bet', itemKey: StatKeysType.CBET, key: 'cbet', hasSeparator: true },
  { title: 'Fold to C-Bet', itemKey: StatKeysType.FTCBET, key: 'foldToCbet', hasSeparator: true },
  { title: 'Steal', itemKey: StatKeysType.STEAL, key: 'steal', hasSeparator: true },
  { title: 'Check/Raise', itemKey: StatKeysType.CR, key: 'checkRaise', hasSeparator: false }
]

const StatsItem: FC<StatsItemProps> = ({item, statsData}) =>  {
  const value = statsData ? statsData[item.key] || 0 : 0
  return (
    <>
      <CustomTouchableOpacity style={styles.SeparateStatView} onPress={() => { onPressStatsInfo(item.itemKey, SHOTS_GAME_STATS_GAME_TYPE.CASH) }}>
        <CustomFastText style={styles.PercentageText}>{`${value}%`}</CustomFastText>
        <InfoField fieldName={item.title} />
      </CustomTouchableOpacity>
      {item.hasSeparator ? <View style={styles.Separator} /> : null}
    </>
  )}

export const StatsRow = memo((props: StatsRowProps) => {

  const { statsData } = props

  return (
    <>
      <View style={styles.StatsRow}>
        {StatsInfoFirstRow.map((item) => <StatsItem key={item.key}  item={item} statsData={statsData} />)}
      </View>
      <View style={styles.HorizontalLine} />
      <View style={styles.StatsRow}>
        {StatsInfoSecondRow.map((item) => <StatsItem key={item.key}  item={item} statsData={statsData} />)}
      </View>
    </>
  )
})
