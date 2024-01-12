import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blue9FA,
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderRadius: 16,
    zIndex: -1,
  },
  UpperContainer: {
    paddingBottom: 8,
    borderBottomWidth: 0.4,
    borderColor: colors.palette.blueCFF,
  },
  EarningsText: {
    fontSize: 14 * Device.tableScale,
    color: colors.palette.greenCCE,
  },
  Earning: {
    fontFamily: fonts.semibold,
    fontSize: 52 * Device.tableScale,
    color: colors.palette.white,
  },
  LowerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
  },
  WinningLedger: {
    color: colors.palette.white,
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.semibold,
    alignSelf: 'center',
    marginTop: 16,
    textDecorationLine: 'underline',
  },
  CoinAnimation: {
    height: 100,
    width: 100,
    marginTop: -2
  },
  FlexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ShimmerContainer: {
    width: '100%',
    height: 300
  }
})
