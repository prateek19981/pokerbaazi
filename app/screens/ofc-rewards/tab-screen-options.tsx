import React from 'react'
import { colors } from '@theme'
import { makeStyles } from './tab-screen-options.style'
import { CustomText, CustomView } from '@components'

export const CustomTabBarLabel = ({ options }) => {
  const { tabName, tabNumber, focused } = options
  const styles = makeStyles(colors)
  return (
    <CustomView testID={`OFC_STAKE_${tabName}`} style={styles.TabBarContainer}>
      <CustomText style={focused ? styles.TabBarNameFocused : styles.TabBarNameDefault}>{tabName}</CustomText>
      <CustomText style={focused ? styles.TabBarStackFocused : styles.TabBarStackDefault}>{tabNumber}</CustomText>
      <CustomText style={[styles.PerPoint, !focused ? styles.PerPointNotFocused : {}]}>per point </CustomText>
    </CustomView>
  )
}
