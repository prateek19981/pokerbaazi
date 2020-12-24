import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    borderRadius: 8
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    // paddingVertical: 4,
    marginHorizontal: 15,
    marginTop: 17,
    height: 99
  } as ViewStyle,

  CardContent1: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 4,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    // backgroundColor: 'red'
  } as ViewStyle,

  TicketDate: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey70
  } as TextStyle,

  TicketDescContainer: {
    paddingTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  TicketDesc: {
    flex: 1
  } as TextStyle,

  TicketTournament: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    // paddingTop: 14,
  } as TextStyle,

  TicketType: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.gray52,
    paddingBottom: 6
  } as TextStyle,

  TicketWorthContainer: {
    flexDirection: 'row',
    paddingBottom: 6
    // flex: 1
  } as ViewStyle,

  TicketWorth: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gray52
  } as TextStyle,

  TicketIcon: {
    width: 16,
    height: 16,
    marginHorizontal: 5
  } as ImageStyle,

  TicketValue: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.black262D
  } as TextStyle,

  CardContent2: {
    flex: 1,
    paddingRight: 14,
    paddingVertical: 4,
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  } as ViewStyle,

  TicketStatusContainer: {
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 8,
    marginTop: -4,
    marginRight: -14,
    width: 120,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.green0F
  } as ViewStyle,

  TicketStatusText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  ArrowWrapper: {
    alignItems: 'flex-end',
    paddingRight: 9
  } as ViewStyle,

  Arrow: {
    borderColor: colors.palette.black,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
  } as TextStyle,

  ArrowPosition: {
    top: 2,
    bottom: 5,
    left: 5,
    right: 5,
  },

  TicketRemaining: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.palette.gray52
  } as ViewStyle,

})
