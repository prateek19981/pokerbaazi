import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  PlayerStatsContainer: {
    color: colors.palette.grey9A,
  } as ViewStyle,

  TabContainer: {
    height: 38,
    marginTop: 3,
    backgroundColor: colors.modalHeaderBackgroundColor,
    flexDirection: 'row',
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  TabLabelContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  ActiveTabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    width: 80,
    borderRadius: 4,
    backgroundColor: colors.palette.blueE7
  } as ViewStyle,

})
