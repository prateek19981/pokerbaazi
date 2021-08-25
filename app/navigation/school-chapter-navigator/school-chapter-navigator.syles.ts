import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = (((Device.screenWidth) / 2) - 17.5)
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    // width: TAB_INDICATOR_WIDTH,
    // marginHorizontal: TAB_INDICATOR_MARGIN,
  },

  TabBarContentContainerStyle: {
    // backgroundColor: 'red',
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
