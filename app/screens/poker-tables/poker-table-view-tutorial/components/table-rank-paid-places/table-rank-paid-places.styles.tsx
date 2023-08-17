import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Center: {
    alignItems: 'center',
  },

  CashRoyaleBackground: {
    marginTop: 4,
    height: 16,
    paddingHorizontal: 12,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black10,
  },

  promotionName: {
    color: colors.palette.yellow3D,
    fontSize: 10,
    fontFamily: fonts.regular,
    opacity: 0.5,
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
