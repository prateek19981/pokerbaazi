import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    backgroundColor: colors.palette.grey08,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 16
  },
  TopRightBg: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 124,
    height: 111
  },
  TitleStyle: {
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold
  },
  SubTitleStyle: {
    marginRight: 60,
    color: colors.palette.grey909,
    fontSize: 14,
    lineHeight: 21,
    fontFamily: fonts.medium
  },
  ListContainer: {
    marginTop: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.greyB61F
  },
  HeaderRow: {
    paddingVertical: 4,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeaderTitle: {
    color: colors.palette.grey909,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.125
  },
  RankTitleStyle: {},
  UserNameTitleStyle: {
    flex: 1,
    marginLeft: 22
  },
  PointTitleStyle: {
    marginRight: 4
  },
  ListInnerContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyB629,
    backgroundColor: colors.palette.white29
  },

  ListInnerContainerAnimation: {
    overflow: 'hidden'
  },

  ViewButton: {
    borderColor: colors.palette.greyA6A,
    backgroundColor: colors.palette.transparent,
    borderWidth: 0.5,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 6
  } as ViewStyle,

  ViewButtonText: {
    color: colors.palette.greyD3D,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 24
  } as TextStyle,

  TitleText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    paddingBottom: 4
  } as TextStyle
}))
