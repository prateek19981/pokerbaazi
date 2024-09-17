import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export interface Colors {
  screenBackgroundColorHigh: string
  cardViewBackgroundColor: string
  inverseWhiteBlackColor: string
  inverseBlackWhiteColor: string
  greyFC: string
  whiteEA: string
  palette: {
    shadowColor: string
    transparent: string
    whiteEA: string
    greyFC: string
  }
}

export const makeStyles = (colors: Colors, isDark: boolean): {
  ScreenHeader: ViewStyle
  CardContainer: ViewStyle
  DropDownText: TextStyle
  Loader: ViewStyle
  TableRoundButton: ImageStyle
  ImagePassword: ImageStyle
  Card: ViewStyle
  TextPassword: TextStyle
  IconStyle: ImageStyle
  HeaderRightComponentContainer: ViewStyle
  DropDownItem: ViewStyle
  Container: ViewStyle
  TwoStepLoader: ViewStyle
  DropDownContainer: ViewStyle
  ContentsPassword: ViewStyle
  IconMore: { marginTop: number; marginLeft: number }
  DropDownContentContainer: ViewStyle
  PasswordCard: ViewStyle
} => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  CardContainer: {
    marginTop: 18
  } as ViewStyle,

  Card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    height: 66,
    marginBottom: 16
  } as ViewStyle,

  PasswordCard: {
    marginBottom: 14,
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  ContentsPassword: {
    flexDirection: 'row'
  } as ViewStyle,

  ImagePassword: {
    height: 24,
    width: 24
  } as ImageStyle,

  TextPassword: {
    marginLeft: 11,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyFC,
    fontSize: 14,
    fontFamily: fonts.regular,
    alignSelf: 'center'
  } as TextStyle,

  Loader: {
    zIndex: 13,
    ...StyleSheet.absoluteFillObject,
    elevation: 5
  } as ViewStyle,

  TwoStepLoader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
    elevation: 5
  } as ViewStyle,

  ScreenHeader: {
    zIndex: 2
  } as ViewStyle,

  IconStyle: {
    color: colors.inverseBlackWhiteColor
  } as ImageStyle,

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

  DropDownContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5
  } as ViewStyle,

  TableRoundButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 24
  } as ImageStyle,

  IconMore: {
    marginLeft: 0,
    marginTop: -2
  },

  DropDownContentContainer: {
    justifyContent: 'flex-start',
    paddingVertical: 0
  } as ViewStyle,

  DropDownItem: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 4
  } as ViewStyle
})
