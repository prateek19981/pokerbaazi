import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@components'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  HeaderBackgroundContainer: {
    position: 'absolute',
    zIndex: 1,
    width: Device.screenWidth,
  } as ViewStyle,

  HeaderBackground: {
    backgroundColor: colors.palette.black00,
    height: HEADER_HEIGHT,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center'
  } as ViewStyle,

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

  TableRoundButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 24,
  },

  IconMore: {
    marginLeft: 0,
    marginTop: -2
  },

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

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  IconStyleDropDown: {
    color: colors.inverseBlackWhiteColor,
  },

  HeaderOverflow: {
    backgroundColor: colors.palette.black00,
    position: 'absolute',
    height: HEADER_HEIGHT,
    width: Device.screenWidth,
    opacity: 1,
  } as ViewStyle,

  ImageContainer: {
    overflow: 'hidden',
  } as ViewStyle,

  CenterComponent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    alignContent: 'center',
  } as ViewStyle,

  CenterComponentText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
  } as TextStyle,

})
