import { fonts, colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  ProgressContainer: {
    marginTop: 6,
    alignSelf: 'center',
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: 9,
    width: '100%',
  },
  ProgressContentContainer: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  EarnText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white,
    marginRight: 2,
  },
  InProgressMoneyCoin: {
    width: 12,
    height: 12,
  },
  InProgressMoreCoinText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white,
    marginLeft: 2,
  },
  Container: {
    width: Device.screenWidth - 32,
    alignSelf: 'center',
    height: 26 + 83,
    backgroundColor: colors.palette.purple89B,
    borderRadius: 8,
    zIndex: -1,
    marginTop: 40 + 32 + 40,
    marginBottom: Device.screenHeight * 0.015,
  },
  HeaderContainer: {
    position: 'absolute',
    bottom: 25,
    zIndex: 1,
    alignSelf: 'center',
  },
  BgIcon: { width: 270 },
  ActiveTargetTagContainer: {
    left: -5,
    top: 8,
    position: 'absolute',
  },
  ActiveTargetTag: {
    width: 76,
    height: 22.5,
  },
  EarnWinContainer: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ArrowIcon: {
    marginLeft: 4,
  },
  FooterContainer: {
    position: 'absolute',
    bottom: 0,
    zIndex: 2,
  },
  ActiveTargetOverlay: {
    width: Device.screenWidth - 32,
    height: 83,
  },
  CoinsEarnedContainer: {
    flexDirection: 'row',
    bottom: 39,
    position: 'absolute',
    width: 267,
    alignSelf: 'center',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  CoinsEarnedText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    lineHeight: 16.8,
    color: colors.palette.white,
  },
  TotalCoinsEarned: {
    fontSize: 14,
    lineHeight: 16,
  },
  ExpiryText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.blueF4,
  },
  ExpireOn: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.redFFB,
  },
  MilestoneProgressContainer: {
    flexDirection: 'row',
    marginLeft: 1,
  },
  EarnWinText: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.white,
    textAlign: 'center',
  },

  TargetPrizeContainer: {
    paddingVertical: 2,
  },

  TargetPrizeText: {
    fontSize: 14,
  },
})
