import React from 'react'

import { CustomFastText, CustomView } from '@components'
import { colors } from '@theme'

import { makeStyles } from './tab-screen-options.style'

export const CustomTabBarLabel = ({ options }) => {
  const { tabName, tabNumber, focused } = options
  const styles = makeStyles(colors)
  return (
    <CustomView testID={`OFC_STAKE_${tabName}`} style={styles.TabBarContainer}>
      <CustomFastText style={focused ? styles.TabBarNameFocused : styles.TabBarNameDefault}>{tabName}</CustomFastText>
      <CustomFastText style={focused ? styles.TabBarStackFocused : styles.TabBarStackDefault}>{tabNumber}</CustomFastText>
      <CustomFastText style={[styles.PerPoint, !focused ? styles.PerPointNotFocused : {}]}>per point </CustomFastText>
    </CustomView>
  )
}
