import React, { useState, useEffect } from 'react'

import { CleverTapNativeDisplayService } from '@services'
import { useTheme } from '@theme'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { makeStyles } from './clevertap-native-display.styles'

export const ClevertapNativeDisplay = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [nativeKV, setNativeKV] = useState('{}')
  console.log('Component called')

  const getNativeDisplayData = async () => {
    const response = await CleverTapNativeDisplayService.getClevertapDisplayUnits()
    console.log('On mount', response)
    setNativeKV(JSON.stringify(response?.custom_kv))
  }

  useEffect(() => {
    getNativeDisplayData()
  }, [])

  return <CustomTouchableOpacity onPress={getNativeDisplayData}>
    <CustomText style={styles.HeaderText}>{`Native text: ${nativeKV} `}</CustomText>
  </CustomTouchableOpacity>
}
