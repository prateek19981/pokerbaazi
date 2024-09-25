import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  PlayerStatsContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  TabContainer: {
    height: 38,
    flexDirection: 'row',
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.greyBDB,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  TabLabelTextActive: {
    color: colors.palette.white
  } as TextStyle,

  NewTag: {
    marginLeft: 10
  } as ViewStyle,

  TabLabelContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  ActiveTabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    width: 80,
    borderRadius: 4,
    backgroundColor: colors.palette.blueE7
  } as ViewStyle

})
