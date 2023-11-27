import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const viewportWidth = Device.screenWidth
const viewportHeight = Device.screenHeight

const BACKGROUND_IMAGE_ASPECT_RATIO = 375 / 812
const BACKGROUND_IMAGE_WIDTH = Device.screenWidth
const BACKGROUND_IMAGE_HEIGHT = BACKGROUND_IMAGE_WIDTH / BACKGROUND_IMAGE_ASPECT_RATIO

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
    height: '100%',
    width: '100%',
  } as ViewStyle,

  ImageContainer: {
    width: BACKGROUND_IMAGE_WIDTH,
    height: viewportHeight,
    flex: 1,
  } as ImageStyle,

  ListContainer: {
    flex: 1,
    paddingTop: 16,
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
    paddingHorizontal: 15,
    paddingVertical: 12,
  } as ViewStyle,

  IconStyle: {
    color: colors.inverseBlackWhiteColor,
  },

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center'
  } as ViewStyle,

  FlatListFooter: {
    height: Device.isIOS ? 280 : 420
  },

  FreeHowToPlayPoker: {
    marginTop: 16,
    height: Device.isIOS ? 280 : 420
  } as ViewStyle

})
