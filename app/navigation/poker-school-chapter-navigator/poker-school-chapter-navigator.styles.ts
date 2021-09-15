import { StyleSheet, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = (((Device.screenWidth) / 2) - 17.5)

export const styles = StyleSheet.create({

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    height: 5
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
    borderBottomColor: colors.palette.blue136,
    borderBottomWidth: 5
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: fonts.regular,
    textAlign: 'center',
    width: TAB_WIDTH,
  },

})
