import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const IMAGE_RATIO = (869 / 1125)

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  TableTitleContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  TableTitle: {
    color: isDark ? colors.palette.greyF2 : colors.palette.black212,
    fontFamily: fonts.medium,
    fontSize: 16,
  } as TextStyle,

  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
  } as ViewStyle,

  RefreshControlStyle: {
    zIndex: 999
  } as ViewStyle,

  EmptyFooter: {
    height: 100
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

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  IconStyleDropDown: {
    color: colors.inverseBlackWhiteColor,
  },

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

  HeaderImageContainer: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1,
  } as ViewStyle,

})
