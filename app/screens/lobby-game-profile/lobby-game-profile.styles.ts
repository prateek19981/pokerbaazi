import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ParentScrollContainer: {
    paddingBottom: 40
  } as ViewStyle,

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    width: TAB_INDICATOR_WIDTH,
    marginHorizontal: TAB_INDICATOR_MARGIN,
  } as ViewStyle,

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
  },

  Flex: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  },
  HeaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: colors.palette.black00,
  },
  ContentContainer: {
    height: 40,
    flexDirection: 'row',
    backgroundColor: colors.palette.black00,
    zIndex: 1,
  },
  TabContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black00,
    width: Device.screenWidth / 4,
    height: 40,
  },
  TabTitle: {
    fontSize: 12,
    lineHeight: 16.8,
    fontFamily: fonts.regular,
  },
  ActiveTabIndicator: {
    height: 2,
    backgroundColor: colors.palette.white,
    width: 82,
    bottom: 0,
    position: 'absolute',
  },
  ScrollContainer: {
    backgroundColor: colors.palette.transparent,
    zIndex: -1,
  }
})
