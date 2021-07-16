import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    flex: 1
  } as ViewStyle,

  TabBarContentContainerStyle: {
    padding: 2,
    width: 130
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    textTransform: 'capitalize'
  } as TextStyle,
})
