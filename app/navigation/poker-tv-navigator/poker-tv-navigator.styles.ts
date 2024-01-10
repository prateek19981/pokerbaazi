import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const styles = StyleSheet.create({
  TabBarItemStyle: { flexDirection: 'row' },
  TabUnfocusedStyle: { opacity: 0.5 },
  TabBarLabelStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    textTransform: 'none'
  }
})
