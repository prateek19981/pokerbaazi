import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  TicketContainer: {
    borderRadius: 16,
    padding: 32
  },

  ItemContainer: {
    marginVertical: -8
  },

  TicketValue: {
    color: colors.palette.grey373,
    fontSize: 14,
    fontFamily: fonts.semibold,
    flex: 1
  },

  BuyinText: {
    textDecorationLine: 'line-through',
    fontSize: 12,
    color: colors.palette.gre7A7
  },

  TicketDate: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginTop: 4
  },

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  RowWithFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },

  DashedSeparator: {
    borderStyle: 'dashed',
    borderWidth: 0.8,
    borderColor: colors.palette.greyD3D,
    width: '100%',
    marginVertical: 15
  },

  TrophyIcon: {
    width: 16,
    height: 16,
    marginRight: 4
  },

  MoneyIcon: {
    width: 16,
    height: 10,
    marginRight: 4
  },

  RankIcon: {
    width: 11,
    height: 16,
    marginRight: 6
  }
})
