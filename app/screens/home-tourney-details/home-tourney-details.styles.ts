import { HEADER_HEIGHT } from '@components'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth
export const DESC_TOOLTIP_WIDTH = 200
export const DESC_TOOLTIP_HEIGHT = 110

export const ARROW_SIZE = 12

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  // ------------ Header

  HeaderRight: {
    flexDirection: 'row'
  } as ViewStyle,

  IconWallet: {
    marginRight: 20,
    marginLeft: 18
  },

  IconQuestion: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 24
  },

  BlurModalButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  LargeIcon: {
    width: 24,
    height: 24,
  } as ImageStyle,

  TourneyDetailNameText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginBottom: 8
  } as TextStyle,

  TourneyDetailText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  HeaderTitleText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  CenterComponent: {
    width: Device.screenWidth - (50 * 2),
    marginHorizontal: 50,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderTitleTextSmall: {
    fontSize: 12
  } as TextStyle,

  PokerBreakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    position: 'absolute',
    bottom: Device.verticalScale(60),
    width: Device.horizontalScale(320),
    borderRadius: 8,
    padding: 15,
    marginTop: 10,
    backgroundColor: colors.palette.orange100
  },
  PokerBreakTagline: {
    color: isDark ? colors.palette.white : colors.palette.black,
    fontFamily: fonts.semibold,
    fontSize: 14,

    marginLeft: 5
  } as TextStyle,
  GamePlayDisabledTagline: {
    marginTop: 15,
    color: isDark ? colors.palette.white : colors.palette.gray,
    fontFamily: fonts.medium
  } as TextStyle,
  PokerBreakTime: {
    color: isDark ? colors.palette.white : colors.palette.redF27,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginRight: 10
  } as TextStyle,

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingLeft: 4
  } as TextStyle,

  DropDownContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5
  } as ViewStyle,

  DropDownContentContainer: {
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 6
  } as ViewStyle,

  // ----- main-content ------//

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  ModalStyle: {
    justifyContent: 'flex-start'
  } as ViewStyle,

  TriangleTourneyDetailViewContainer: {
    position: 'absolute',
    right: -9
  } as ViewStyle,

  DropDownParentTourneyDetailViewWithShadow: {
    alignSelf: 'flex-end',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    justifyContent: 'center',
    marginTop: 6,

    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5
  } as ViewStyle,

  // -------- navigator --------//

  NavigatorContainer: {
    flex: 1
  } as ViewStyle,

  LinearGradientBG: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 62
  } as ViewStyle,

  InitialLayout: {
    width,
    height: 100
  },

  TabBarStyle: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5
  },

  IndicatorStyle: {
    height: 3,
    width: 52,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (width / 4 - 52) / 2
  },

  LabelStyle: {
    fontSize: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },

  NavigatorIconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },

  // Description tool tip style
  ToolTipContainer: {
    position: 'absolute',
    top: HEADER_HEIGHT - 10,
    right: -16
  } as ViewStyle,

  ToolTipContentContainer: {
    borderRadius: 12,
    width: 300,
    backgroundColor: colors.tooltipColor,
    zIndex: 99,
    paddingVertical: 16,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ToolTipArrow: {
    position: 'absolute',
    top: -ARROW_SIZE / 2,
    right: 20,
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    backgroundColor: colors.tooltipColor,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    transform: [{ rotate: '45deg' }]
  }

})
