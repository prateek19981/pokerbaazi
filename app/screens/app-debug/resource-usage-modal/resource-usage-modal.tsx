import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import PerformanceStats from 'react-native-performance-stats'

import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './resource-usage-modal.styles'
import { CustomFastText } from '@components'

const STATS_LABEL = {
  viewCount: 'Views(T)',
  visibleViewCount: 'Views',
  usedCpu: 'CPU',
  jsFps: 'JS',
  uiFps: 'UI',
  usedRam: 'RAM',
  framesDropped: 'Dropped'
}
export const ResourceUsageModal = observer(() => {

  const store = useStores()

  const [stats, setStats] = useState({})
  const listener = useRef(null)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { showResourceUsageModal } = store.DebuggerStore

  useEffect(() => {
    if (showResourceUsageModal) {
      if (!listener.current) {
        listener.current = PerformanceStats.addListener(setStats)
      }
      PerformanceStats.start(true)
    } else {
      listener.current?.remove()
      listener.current = null
      PerformanceStats.stop()
    }
  }, [showResourceUsageModal])

  useEffect(() => {
    return () => {
      listener.current?.remove()
      listener.current = null
      PerformanceStats.stop()
    }
  }, [])

  if (showResourceUsageModal) {
    return (
      <View style={styles.Container}>
        {Object.keys(stats).map((key) => {
          return (
            <View key={key} style={styles.StatContainer}>
              <CustomFastText style={styles.Text}>{STATS_LABEL[key] || key}</CustomFastText>
              <CustomFastText style={styles.Text}>{parseInt(stats[key])}</CustomFastText>
            </View>
          )
        })}
      </View>
    )
  } else {
    return null
  }
})
