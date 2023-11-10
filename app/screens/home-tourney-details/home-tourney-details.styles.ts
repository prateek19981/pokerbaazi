import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  // ------------ Header

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  TableRoundButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 24,
  },
  IconWallet: {
    marginRight: 20,
    marginLeft: 18,
  },
  IconQuestion: {
    marginTop: -2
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

  TourneyDetailText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.grey4F,
    lineHeight: 14,
    fontSize: 12,
    fontFamily: fonts.regular,
    marginHorizontal: 10,
    textAlign: 'center',
  } as TextStyle,

  HeaderTitleText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  CenterComponent: {
    width: 270
  },

  HeaderTitleTextSmall: {
    fontSize: 12,
  } as TextStyle,

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  DropDownContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,
  DropDownContentContainer: {
    justifyContent: 'flex-start',
    paddingVertical: 12,
  } as ViewStyle,

  // ----- main-content ------//

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  ModalStyle: {
    justifyContent: 'flex-start',
  } as ViewStyle,

  TriangleTourneyDetailViewContainer: {
    position: 'absolute',
    right: -9,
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
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  // -------- navigator --------//

  NavigatorContainer: {
    flex: 1,
  } as ViewStyle,

  LinearGradientBG: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 62,
  } as ViewStyle,

  InitialLayout: {
    width,
    height: 100,
  },

  TabBarStyle: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  },

  IndicatorStyle: {
    height: 3,
    width: 52,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (width / 4 - 52) / 2,
  },

  LabelStyle: {
    fontSize: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  NavigatorIconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

})
