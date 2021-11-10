import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth
const TAB_WIDTH = width / 4
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LabelStyle: {
    fontSize: 12,
    lineHeight: 17,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: fonts.regular,
    textTransform: 'capitalize',
    width: width / 4,
    textAlign: 'center',
    color: colors.palette.grey9E
  } as TextStyle,

  TabBarStyle: {
    elevation: 4.5,
    height: 43,
    backgroundColor: colors.palette.white,
    borderRadius: 0,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 10
  } as ViewStyle,

  IndicatorStyle: {
    height: 2,
    width: TAB_INDICATOR_WIDTH,
    marginTop: 3,
    backgroundColor: isDark ? colors.palette.white : colors.palette.blue04,
    marginHorizontal: TAB_INDICATOR_MARGIN,
  } as ViewStyle,

  TabBarContentContainerStyle: {
    paddingVertical: 10,

  } as ViewStyle,

  ActiveLabelStyle: {
    color: isDark ? colors.palette.white : colors.palette.blue04
  } as TextStyle,

  ActiveTabContainerStyle: {
    borderBottomWidth: 2,
    borderColor: isDark ? colors.palette.white : colors.palette.blue04,
  } as ViewStyle,

  TabContainerStyle: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
  } as ViewStyle,

})
