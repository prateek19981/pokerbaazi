import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  CardContainer: {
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
    marginTop: 18,
    marginVertical: 7,
  } as ViewStyle,

  TFACard: {
    marginVertical: 7,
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
    zIndex: 100,
    ...StyleSheet.absoluteFillObject
  } as ViewStyle
})
