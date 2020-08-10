import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../theme'
import { Device } from '../../utils'

const viewportWidth = Device.screenWidth
const viewportHeight = Device.screenHeight

export const styles = StyleSheet.create({
  MainContainer: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
    height: '100%',
  } as ViewStyle,

  BlurModalButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  ButtonTitle: {
    color: colors.palette.grey9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  ListContainer: {
    flex: 1,
  } as ViewStyle,

  // header

  Header: {
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  IconBack: {
    height: 40,
    width: 40
  },
  Icon: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    height: 32,
    width: 24,
  },
  IconWallet: {
    marginRight: 20,
    marginLeft: 18,
  },
  IconMore: {
    marginLeft: 0,
  },

  // ------------ modal-styles ----------- //

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  HeaderTextTriangle: {
    marginTop: 6,
    marginLeft: 3,
    borderWidth: 5,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.transparent,
    borderTopColor: colors.palette.white,
  } as TextStyle,

  ActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -8,
  } as ViewStyle,

  IconStyle: {
    height: 32,
    width: 32,
    marginHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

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
})
