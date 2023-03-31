import { StyleSheet } from 'react-native'

import { fonts, colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    marginTop: 40,
    marginHorizontal: 30,
  },
  ContentContainer: {
    flexDirection: 'row',
  },
  TargetIcon: {
    width: 150,
    height: 110,
  },
  InnerContainer: {
    marginLeft: 8,
  },
  TotalWinningAmount: {
    fontFamily: fonts.medium,
    fontSize: 32,
    color: colors.palette.white,
  },
  TotalWinningAmountSmall: {
    fontFamily: fonts.medium,
    fontSize: 28,
    color: colors.palette.white,
  },
  TotalWinningsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  TotalWinningsText: {
    fontSize: 14,
    color: colors.palette.white,
    marginRight: 6,
  },
  CheckCoinsEarnedButton: {
    flexDirection: 'row',
    backgroundColor: colors.palette.green22,
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderRadius: 4,
    marginBottom: Device.isAndroid ? 15 : 0
  },
  CheckCoinsEarnedText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.white,
  },
  ArrowDownDefault: {
    marginLeft: 6,
  },
})
