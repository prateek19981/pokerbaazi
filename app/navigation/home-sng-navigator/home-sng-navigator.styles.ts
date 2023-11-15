import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const styles = StyleSheet.create({
  TabBarItem: {
    paddingHorizontal: 1,
    paddingVertical: 0,
  } as ViewStyle,

  LabelStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    fontSize: 11,
    marginVertical: 2,
    fontFamily: fonts.regular,
  } as TextStyle,

  TabIconContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle
})
