import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyle = createStyleSheet((colors) => ({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  },
  Heading: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: 8
  } as TextStyle,

  textAlignCenter: {
    textAlign: 'center'
  } as TextStyle,

  SuccessView: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 34
  } as TextStyle,

  CircleTickIcon: {
    height: 40,
    width: 40,
    marginVertical: 20
  } as ImageStyle,

  OkayButton: {
    backgroundColor: colors.palette.yellowB5,
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    borderRadius: 8,
    marginTop: 30,
    width: '100%'
  } as ViewStyle,

  OkayButtonText: {
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle
}))
