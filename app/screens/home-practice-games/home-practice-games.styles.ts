import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const viewportWidth = Device.screenWidth
const viewportHeight = Device.screenHeight

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
    height: '100%',
  } as ViewStyle,

  ListContainer: {
    flex: 1,
  } as ViewStyle,

  // header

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
    backgroundColor: colors.palette.white,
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

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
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

  OpenTable: {
    position: 'absolute',
    flexDirection: 'row',
    height: 32,
    borderRadius: 20,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black1F,
    shadowColor: colors.palette.black4D,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4.5,
  } as ViewStyle,

  OpenTableText: {
    color: colors.palette.whiteFF,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 16,
    marginRight: 6,
  } as TextStyle,

})
