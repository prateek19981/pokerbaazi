import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  CardContainer: {
    marginTop: 18,
  } as ViewStyle,

  Card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 16,
    height: 66,
  } as ViewStyle,

  PasswordCard: {
    marginBottom: 14,
  } as ViewStyle,

  ContentsPassword: {
    flexDirection: 'row',
  } as ViewStyle,

  TextPassword: {
    marginLeft: 11,
    color: colors.palette.greyFC,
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
