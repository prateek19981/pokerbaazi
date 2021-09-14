import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

const TAB_WIDTH = 100

export const styles = StyleSheet.create({

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    width: TAB_WIDTH,
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
  },

})
