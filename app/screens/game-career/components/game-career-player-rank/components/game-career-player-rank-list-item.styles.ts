import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginVertical: 6
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  RankContainer: {
    flex: 0.2,
    alignItems: 'center'
  } as ViewStyle,

  Avatar: {
    width: 32,
    height: 32
  } as ViewStyle,

  PlayerRank: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.grey373,
    lineHeight: 20,
    fontWeight: '400',
    textAlign: 'center'
  } as TextStyle,

  IconNameLocationContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginLeft: 24
  } as ViewStyle,

  PlayerDetails: {
    marginLeft: 8
  } as ViewStyle,

  PlayerName: {
    fontFamily: fonts.regular,
    fontSize: 12,
    fontWeight: '400',
    color: colors.palette.grey373,
    lineHeight: 18
  } as TextStyle,

  PlayerState: {
    fontFamily: fonts.regular,
    fontSize: 11,
    fontWeight: '400',
    color: colors.palette.greyA6A,
    lineHeight: 14
  } as TextStyle,

  PlayerScore: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 12,
    fontWeight: '500',
    color: colors.palette.blue04,
    lineHeight: 18,
    textAlign: 'right'
  } as TextStyle
})
