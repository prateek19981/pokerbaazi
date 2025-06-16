import { fonts, colors } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  TicketImage: {
    marginTop: 16,
    width: 228,
    height: 41,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14
  }as ImageStyle,

  TicketInfoContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  TournamentNameText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  TournamentDateText: {
    marginTop: 3,
    fontSize: 9,
    fontFamily: fonts.medium,
    color: colors.palette.greyC7
  } as TextStyle,

  Arrow: {
    marginLeft: 4,
    height: 18,
    width: 18,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    transform: [{ rotate: '180deg' }]
  },

  AmountOuterContainer: {
    paddingTop: 16,
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AmountContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AmountText: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  AmountLabel: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyBA1,
    textAlign: 'center'
  } as TextStyle,

  PlusContainer: {
    marginHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  PlusText: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  ThankYouTextContainer: {
    paddingTop: 0
  } as ViewStyle,

  ThankYouText: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center'
  } as ViewStyle,

  FinalText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    marginBottom: -3,
    marginTop: 16
  } as TextStyle,

  Asterisk: {
    fontSize: 8,
    fontFamily: fonts.medium,
    color: colors.palette.grey9D,
    textAlign: 'center',
    marginTop: 2
  } as TextStyle
})
