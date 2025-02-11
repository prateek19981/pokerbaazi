import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12
  } as ViewStyle,
  GradientContainer: {
    marginHorizontal: 16,
    borderRadius: 8,
    marginBottom: 16
  } as ViewStyle,
  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  PrimaryText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,
  Icon: { width: 15, height: 17, marginRight: 4 } as ImageStyle,
  GoldText: {
    fontSize: 12,
    color: colors.palette.yellowB5,
    fontFamily: fonts.bold
  },
  MediumText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle
}))
