import { StyleSheet, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = (((Device.screenWidth) / 2) - 17.5)

export const styles = StyleSheet.create({

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
    borderBottomColor: colors.palette.blue136,
    borderBottomWidth: 2
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
  },

})
