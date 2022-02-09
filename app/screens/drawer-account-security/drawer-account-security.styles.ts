import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  CardContainer: {
    marginTop: 18,
  } as ViewStyle,

  Card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 16,
    height: 66,
  } as ViewStyle,

  PasswordCard: {
    marginBottom: 14,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  ContentsPassword: {
    flexDirection: 'row',
  } as ViewStyle,

  TextPassword: {
    marginLeft: 11,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyFC,
    fontSize: 14,
    fontFamily: fonts.regular,
    alignSelf: 'center',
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
  } as ViewStyle
})
