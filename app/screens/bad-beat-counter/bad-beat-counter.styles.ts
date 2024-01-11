import { Device } from "@baazi-games/rn-utils-device"
import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.blueF1E,
    justifyContent: 'center'
  } as ViewStyle,

  ScreenHeaderStyle: {
    backgroundColor: colors.palette.blueF1E,
  },

  Icon: {
    color: colors.palette.white,
  },

  DividerContainer: {
    backgroundColor: colors.palette.blueF1E,
  },

  Divider: {
    backgroundColor: colors.palette.blue828,
    height: 2,
    width: Device.screenWidth,
    marginTop: 12 * Device.tableScale,
  },

  Padding: {
    paddingVertical: 18 * Device.tableScale,
  },

  BadBeatsHeaderTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20 * Device.tableScale,
  },
  BadBeatsHeaderTitle: {
    fontWeight: '500',
    fontSize: 18 * Device.tableScale,
    color: colors.palette.greyF2,
    marginRight: 8,
  },

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ViewAll: {
    fontSize: 14 * Device.tableScale,
    fontWeight: '400',
    color: colors.palette.greyF2,
    marginTop: 3,
    textDecorationLine: 'underline'
  },

  BadBeatList: {
    paddingTop: 10,
    paddingHorizontal: 16 * Device.tableScale,
    minHeight: 100
  },

  Flex: {
    flex: 1,
  },
  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 8
  } as ViewStyle,
  ToolTipContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  } as ViewStyle,
  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4
  } as TextStyle,
  ToolTipIcon: {
    marginTop: Device.isAndroid ? 3 : 0,
    padding: 4,
  },
  Title: {
    fontFamily: fonts.bold,
    color: colors.palette.greyF2,
    fontSize: 18 * Device.tableScale,
    marginRight: 7,
  },
  BadBeatTitleContainer: {
    height: 65,
    width: Device.screenWidth,
    backgroundColor: colors.palette.blue827,
    paddingHorizontal: 20,
    zIndex: 10,
    top: 35,
  },
  ToolTipContainers: {
    marginTop: 20,
    flexDirection: 'row'
  },
  BBCHint: {
    color: colors.palette.white,
    fontSize: 10.5 * Device.tableScale,
    marginTop: 10
  },
  KnowMore: {
    color: colors.palette.blue,
    fontSize: 10.5 * Device.tableScale,
    marginTop: 8
  }
})
