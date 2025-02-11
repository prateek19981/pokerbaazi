import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 12,
    overflow: 'hidden'
  } as ViewStyle,
  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  PrimaryText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey373,
    fontFamily: fonts.semibold
  } as TextStyle,
  Icon: { width: 12, height: 13.5, marginRight: 4, paddingVertical: 1.2, paddingHorizontal: 2 } as ImageStyle,
  GoldText: {
    fontSize: 12,
    color: colors.palette.yellowB5,
    fontFamily: fonts.semibold
  },
  SecondaryText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey373,
    fontFamily: fonts.medium
  },
  Triangle: {
    width: 12,
    height: 8,
    position: 'absolute',
    top: -8,
    left: 33
  } as ImageStyle,
  PositionLeft: {
    left: 16
  }
}))
