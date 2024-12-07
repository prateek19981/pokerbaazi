import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'

export const styles = StyleSheet.create({
  MyTrophiesContainer: {
    height: STATS_CONTAINER_HEIGHT,
    borderTopWidth: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  TrophiesWonTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    maxWidth: 140
  } as TextStyle,

  TrophiesWonTitle: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    marginLeft: 16,
    marginRight: 4
  } as TextStyle,

  ListContainerStyle: {
    paddingHorizontal: 16
  } as ViewStyle,

  ItemSeparator: {
    paddingHorizontal: 8
  } as ViewStyle,

  TrophyBackgroundImg: {
    height: 137,
    width: 98
  } as ImageStyle,

  TrophyImageWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TrophyImage: {
    height: 80,
    width: 80
  } as ImageStyle,

  TrophyNameWrapper: {
    height: 24,
    justifyContent: 'center'
  } as ViewStyle,

  TrophyName: {
    fontSize: 10,
    lineHeight: 12,
    marginBottom: 6,
    marginHorizontal: 5,
    textAlign: 'center',
    fontFamily: fonts.semibold,
    color: colors.palette.goldC7
  } as TextStyle
})
