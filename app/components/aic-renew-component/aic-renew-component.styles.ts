import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flexDirection: 'row',
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.palette.whiteF3,
    padding: 16,
    justifyContent: 'space-between',
    marginBottom: 24,
    overflow: 'hidden'
  } as ImageStyle,
  LeftContainer: { flex: 1 } as ViewStyle,
  RightContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
  LeftTextContainer: {
    backgroundColor: colors.palette.yellowB5,
    borderRadius: 4,
    paddingHorizontal: 9,
    paddingVertical: 2,
    position: 'relative',
    top: -5
  } as ViewStyle,
  PrimaryText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.semibold,
    color: colors.palette.grey373,
    marginBottom: 8
  } as TextStyle,
  SecondaryText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.gre7A7
  } as TextStyle,
  Bold: {
    fontFamily: fonts.bold,
    color: colors.palette.grey373
  } as TextStyle,
  LogoIcon: {
    width: 28,
    height: 32,
    position: 'relative',
    top: -6,
    right: -2
  },
  LogoContainer: {
    justifyContent: 'flex-end',
    flexDirection: 'row'
  } as ViewStyle,
  RightRenewContainer: {
    justifyContent: 'space-between'
  } as ViewStyle,
  RenewButton: {
    backgroundColor: colors.palette.yellowB5,
    borderRadius: 8,
    paddingHorizontal: 22.5,
    paddingVertical: 8,
    marginTop: 16,
    borderWidth: 0,
    minWidth: 90,
    height: 30,
    flex: 1
  } as ViewStyle,
  RenewText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  } as TextStyle,
  LogoLargeIcon: {
    width: 42,
    height: 48,
    marginRight: 8,
    marginLeft: 4
  },
  KnowMoreText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.lightblue,
    marginTop: 8
  },
  GoldText: {
    color: colors.palette.yellowB5,
    fontFamily: fonts.bold,
    fontSize: 14
  }
}))
