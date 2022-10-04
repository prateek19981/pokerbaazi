import { StyleSheet } from "react-native"
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth - 32,
    alignSelf: 'center',
    height: 26 + 62,
    backgroundColor: colors.palette.purple89B,
    borderRadius: 8,
    zIndex: -1,
    marginTop: 70
  },
  TopView: {
    position: 'absolute',
    bottom: 0,
    zIndex: 1,
    alignSelf: 'center',
  },
  ExpiredBackground: {
    width: 270,
    minHeight: 62 + 26 + 40,
  },
  ExpiredOverlay: {
    left: -5,
    top: 7.5,
    position: 'absolute'
  },
  ExpiredTag: {
    width: 76,
    height: 22.5
  },
  ExpiryInfoContainer: {
    marginTop: 17,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  PrizeText: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.white,
    textAlign: 'center'
  },
  ArrowIcon: {
    width: 11,
    height: 6,
    transform: [{ rotate: '-90deg' }],
    marginLeft: 4,
  },
  InfoContainer: {
    marginTop: 4,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  MoneyIcon: {
    width: 36,
    height: 26
  },
  MoneyEarned: {
    fontSize: 20,
    lineHeight: 24,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    marginLeft: 6,
    textAlign: 'center'
  },
  BottomContainer: {
    position: 'absolute',
    bottom: 0,
    zIndex: 2
  },
  ExpiredBackgroundOverlay: {
    width: Device.screenWidth - 32,
    height: 62,
  },
  BottomInfoContainer: {
    flexDirection: 'row',
    bottom: 18.5,
    position: 'absolute',
    width: 267,
    alignSelf: 'center',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  CoinText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    lineHeight: 16.8,
    color: colors.palette.white,
  },
  ExpiryDateText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.blueF4
  },
  InnerDateText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.redFFB
  },
  InnerCoinText: {
    fontSize: 14,
    lineHeight: 16
  }
}
)
