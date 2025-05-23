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
  CountText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.semibold,
    color: colors.palette.orange61
  } as TextStyle,
  LeftText: {
    fontSize: 9,
    lineHeight: 11,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,
  CountContainer: {
    paddingHorizontal: 8,
    paddingVertical: 10,
    overflow: 'visible'
  } as ImageStyle,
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
    color: colors.palette.grey373
  } as TextStyle,
  SecondaryText: {
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  } as TextStyle,
  SemiBold: {
    fontFamily: fonts.semibold
  } as TextStyle,
  RedText: {
    color: colors.palette.redAE3
  },
  Row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  } as ViewStyle,
  InfoIcon: {
    paddingLeft: 4
  },
  SmallCountText: {
    fontSize: 10
  },
  Flex: {
    flex: 1
  }
}))
