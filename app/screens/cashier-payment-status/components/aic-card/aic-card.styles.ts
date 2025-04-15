import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 8,
    padding: 12,
    backgroundColor: colors.palette.whiteF3,
    marginHorizontal: 16,
    marginTop: 24,
    marignBottom: 8
  } as ViewStyle,
  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  PrimaryText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.shadowBlack,
    fontFamily: fonts.semibold
  } as TextStyle,
  BoldText: {
    fontFamily: fonts.bold
  },
  SecondaryText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    color: colors.palette.gre7A7,
    marginTop: 4
  } as TextStyle,
  Icon: { width: 28, height: 32, marginRight: 8 } as ImageStyle,
  GoldText: {
    fontSize: 12,
    color: colors.palette.yellowB5,
    fontFamily: fonts.semibold,
    marginRight: 4
  },
  MoreIcon: {
    transform: [{ rotate: '90deg' }]
  }
}))
