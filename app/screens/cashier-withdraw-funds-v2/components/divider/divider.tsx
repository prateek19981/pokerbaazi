import { CustomView } from '@components'
import React from 'react'
import { useTheme } from '@theme'
import { makeStyles } from './divider.styles'

export const Divider = ({ style = {} }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return <CustomView style={[styles.Divider, style]} />
}
