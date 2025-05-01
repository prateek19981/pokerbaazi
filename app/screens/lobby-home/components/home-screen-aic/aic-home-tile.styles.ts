import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  MainContainer: {
    marginTop: 8
  },
  Container: {
    flexDirection: 'row',
    marginHorizontal: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.whiteF3,
    padding: 16,
    justifyContent: 'space-between',
    overflow: 'hidden',
    // alignItems: 'center',
    marginBottom: 24
  } as ImageStyle,
  LeftContainer: { flex: 1 } as ViewStyle,
  RightContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  PrimaryText: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.palette.grey373,
    fontFamily: fonts.medium,
    marginRight: 4
  } as TextStyle,
  Bold: {
    fontFamily: fonts.bold
  } as TextStyle,
  LogoIcon: {
    width: 28,
    height: 32,
    position: 'relative',
    top: -8.5,
    right: -4
  },
  LogoLargeIcon: {
    width: 60,
    height: 66,
    marginRight: 8,
    marginLeft: 4
  },
  SavingText: {
    fontSize: 24,
    lineHeight: 29,
    fontFamily: fonts.semibold,
    color: colors.palette.yellowB5
  },
  NonMemberText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.yellowB5
  },
  SavingTextLessThan10: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.gre7A7,
    marginTop: 4
  },
  SavingChestText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.black00
  },
  ArrowContainer: {
    width: 20,
    height: 20,
    marginLeft: 10,
    borderRadius: 10,
    backgroundColor: colors.palette.greyF0,
    justifyContent: 'center',
    alignItems: 'center'
  },
  Row: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center'
  }
}))
