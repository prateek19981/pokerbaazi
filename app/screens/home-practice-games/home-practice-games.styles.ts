import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const viewportWidth = Device.screenWidth
const viewportHeight = Device.screenHeight

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
    height: '100%',
  } as ViewStyle,

  TitleStyle: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.regular,
  } as TextStyle,

  ListContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  // header

  TableRoundButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
  },
  IconWallet: {
    marginRight: Device.isShortScreen ? 0 : 20,
    marginLeft: 18,
  },
  IconMore: {
    marginLeft: 0,
    marginTop: -2
  },

  // ------------ modal-styles ----------- //

  HitSlop: {
    top: 4,
    bottom: 4,
    left: 4,
    right: 4,
  },

  FlatListItem: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  NavigationTextSelected: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  NavigationTextNormal: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  BlurStyle: {
    height: viewportHeight + 300,
    width: viewportWidth + 100,
    position: 'absolute',
    top: -30,
    left: -30,
    bottom: 0,
    right: 0,
  } as ViewStyle,

  FlatListView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 370,
  } as ViewStyle,

  CrossIconStyle: {
    bottom: 40,
    position: 'absolute',
    alignSelf: 'center',
  },

  // ----------- DropDown
  DropDownContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    shadowColor: colors.palette.shadowColor,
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

  DropDownItem: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 12,
  } as ViewStyle,

  IconStyleDropDown: {
    color: colors.inverseBlackWhiteColor,
  },

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  LabelStyle: {
    fontSize: 12,
    justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  TabBarStyle: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  IndicatorStyle: {
    height: 3,
    width: 110,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (Device.screenWidth / 4 - 15) / 2,
  } as ViewStyle,

  NavigatorIconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  InitialLayout: {
    width: Device.screenWidth,
    height: 100,
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center'
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  AmountText: {
    color: colors.palette.white,
  } as TextStyle,

  // Free roll

  FreeRollListContainer: {
    flex: 1,
    marginTop: 0,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  ContentIcon: {
    marginLeft: 16,
  },

  ContentValue: {
    marginLeft: 8,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.tournamentSectionHeaderTextColor,
  } as TextStyle,

  Content: {
    flexDirection: 'row',
    marginTop: 8,
    height: 30,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 8,
  } as ViewStyle,

  FinishedContainer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.greyC1C1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    height: 40,
    marginTop: 12,
    marginBottom: 200,
    paddingHorizontal: 20,
  } as ViewStyle,

  FinishedText: {
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.semibold,
    fontSize: 12,
  } as TextStyle,

  FlashListEmptyView: {
    marginTop: 50,
  } as ViewStyle,
})
