import React, { memo } from 'react'
import { ShowdownStatsProps } from './showdown-stats.props'
import { PROGRESS_WIDTH, styles } from './showdown-stats.styles'
import { View } from 'react-native'

export const ShowdownStats = memo((props: ShowdownStatsProps) => {

  const { wtsd, wsd } = props

  const wtsdWidth = wtsd ? wtsd * (PROGRESS_WIDTH / 100) : 0
  const wsdWidth = wsd ? (wsd * wtsd / 100) * (PROGRESS_WIDTH / 100) : 0

  return (
    <View>
      <View style={styles.ShowDownProgressBackground} />
      <View style={[styles.OverlappedShowdownProgress, styles.WentToShowdownProgress, { width: wtsdWidth }]} />
      <View style={[styles.OverlappedShowdownProgress, styles.WonAtShowdownProgress, { width: wsdWidth }]} />
    </View>
  )
})
