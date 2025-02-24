import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const BACKGROUND_ASPECT_RATIO = 300 / 417
const BACKGROUND_HEIGHT = 124
const BACKGROUND_WIDTH = BACKGROUND_HEIGHT * BACKGROUND_ASPECT_RATIO

export const styles = StyleSheet.create({
  MyTrophiesContainer: {
    borderTopWidth: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    justifyContent: 'space-evenly'
  } as ViewStyle,

  TrophyBackgroundImg: {
    height: BACKGROUND_HEIGHT,
    width: BACKGROUND_WIDTH
  } as ImageStyle,

  TrophiesWonTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center'
    // marginBottom: 16
    // backgroundColor: 'red'
  } as TextStyle,

  TrophiesWonTitle: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    marginLeft: 16,
    marginRight: 4
  } as TextStyle,

  ListContainerStyle: {
    paddingHorizontal: 16
    // backgroundColor: 'green'
  } as ViewStyle,

  ItemSeparator: {
    paddingHorizontal: 8
  } as ViewStyle,

  TrophyImageWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TrophyNameWrapper: {
    justifyContent: 'center'
  } as ViewStyle,

  TrophyName: {
    fontSize: 12,
    marginBottom: 6,
    marginHorizontal: 10,
    textAlign: 'center',
    fontFamily: fonts.semibold,
    color: colors.palette.goldC7
  } as TextStyle
})
