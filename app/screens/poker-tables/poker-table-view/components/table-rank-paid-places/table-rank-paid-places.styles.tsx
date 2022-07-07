import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Center: {
    alignItems: 'center',
  },

  CashRoyaleBackground: {
    marginTop: 6 * Device.tableScale,
    height: 16 * Device.tableScale,
    justifyContent: 'center',
  },

  PromotionType: {
    color: colors.palette.yellow3D,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase',
  },

  RankAndTotalPaid: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  RankIcon: {
    height: 18 * Device.tableScale,
    width: 16 * Device.tableScale,
  },

  RankAndTotalPaidText: {
    color: colors.palette.whiteA1,
    fontSize: 10,
    fontFamily: fonts.regular,
  },

  Rank: {
    color: colors.palette.yellow89,
    fontSize: 11.5928,
    fontFamily: fonts.regular,
  },
})
