import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
    height: '100%',
  } as ViewStyle,

  ListContainer: {
    flex: 1,
  } as ViewStyle,

  TicketDescContainer: {} as ViewStyle,

  TicketDesc: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    paddingVertical: 7,
  } as TextStyle,

  TicketWorthContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  TicketIcon: {
    width: 16,
    height: 16,
    marginHorizontal: 5,
  } as ImageStyle,

  TicketWorth: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gray52,
  } as TextStyle,

  TicketValue: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.black262D,
  } as TextStyle,

  TicketStatusContainer: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 120,
    height: 24,
    alignItems: 'center',
  } as ViewStyle,

  TicketStatusText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  TicketContainer: {
    height: 104,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 20,
    paddingVertical: 8,
    justifyContent: 'space-between',
  },

  TicketDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 7,
  } as ViewStyle,

  TicketExpiredContainer: {
    alignItems: 'center',
    marginTop: 17
  },

  TicketExpiredText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    marginTop: 7,
    color: colors.palette.greyFC
  }
})
