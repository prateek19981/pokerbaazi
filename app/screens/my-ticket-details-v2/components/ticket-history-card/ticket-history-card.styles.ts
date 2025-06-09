import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  HistoryCard: {
    justifyContent: 'flex-start',
    borderWidth: 0.5,
    borderRadius: 16,
    borderColor: colors.palette.grey200,
    padding: 12
  } as ViewStyle,

  TicketStatus: {
    alignSelf: 'flex-start',
    padding: 4,
    borderRadius: 4
  } as ViewStyle,

  TicketStatusText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    textTransform: 'capitalize'
  } as TextStyle,

  TicketNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8
  } as ViewStyle,

  TicketName: {
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  AmountText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.green0F
  } as TextStyle,

  DateTime: {
    fontSize: 10,
    color: colors.palette.grey9D,
    marginTop: 4
  } as TextStyle,

  TopContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4
  } as ViewStyle,

  TicketCountPill: {
    backgroundColor: colors.palette.yellowFEF,
    alignSelf: 'flex-start',
    padding: 4,
    borderRadius: 4
  } as ViewStyle,

  TicketCountText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 12,
    color: colors.palette.yellow635
  } as TextStyle

})