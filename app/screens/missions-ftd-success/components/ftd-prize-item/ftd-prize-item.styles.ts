import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  PrizeContainer: {
    height: 80,
    width: Device.screenWidth - 32,
    alignItems: 'center',
    paddingHorizontal: 20,
    flexDirection: 'row',
  } as ViewStyle,
  CoinLottie: {
    height: 48,
    width: 48,
    marginRight: 20
  } as ViewStyle,
  TotalReward: {
    fontFamily: fonts.bold,
    fontSize: 24
  } as TextStyle,
  PrizeType: {
    fontSize: 14,
    color: colors.palette.gold3DA,
  } as TextStyle,
  PromoContainer: {
    height: 60,
    width: 300
  } as ViewStyle,
  MaxPromoImage: {
    height: 60,
    width: 165
  } as ViewStyle,
  PrizeItemBackground: {
    borderRadius: 16,
    overflow: 'hidden',
    bottom: 30,
  },
})
