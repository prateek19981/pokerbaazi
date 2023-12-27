import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  TourneyHeaderContainer: {
    marginBottom: -10,
  } as ViewStyle,

  TicketHeaderContainer: {
    marginVertical: 10,
  } as ViewStyle,

  Supporters: {
    height: 6,
    width: 40,
  } as ImageStyle,

  HeaderText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: colors.palette.white,
    marginVertical: 12,
    marginHorizontal: 10,
  } as TextStyle,

})
