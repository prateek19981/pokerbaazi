import React, { useState, useEffect } from 'react'
import { Text } from 'react-native'
import { CleverTapNativeDisplayService } from '@services'
import { makeStyles } from './clevertap-native-display.styles'
import { useTheme } from '@theme'

export const ClevertapNativeDisplay = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [nativeKV, setNativeKV] = useState('{}')

  const getNativeDisplayData = async () => {
    const response = await CleverTapNativeDisplayService.getClevertapDisplayUnits()
    setNativeKV(JSON.stringify(response?.custom_kv))
  }

  useEffect(() => {
    getNativeDisplayData()
  }, [])

  return <Text style={styles.HeaderText}>{`Native text: ${nativeKV} `}</Text>
}
