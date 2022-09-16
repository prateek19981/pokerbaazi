import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  HomeScreenTileContainer: {
    height: 182,
    width: Device.screenWidth - 32,
    marginLeft: 18,
    marginVertical: 14
  } as ViewStyle,
  Header: {
    flexDirection: 'row',
    marginBottom: 20,
    marginTop: 10,
  },
  ActiveIconContainer: {
    position: 'absolute',
    top: 10,
    left: -5,
  },
  ActiveIcon: {
    width: 76,
    height: 22.5
  },
  ExpiryContainer: {
    paddingLeft: 75,
    marginTop: 2
  },
  ExpiryText: {
    fontFamily: fonts.regular,
    color: colors.palette.whiteEA,
    fontSize: 10,
    lineHeight: 12
  },
  CoinsContainer: {
    height: 20,
    position: 'absolute',
    flexDirection: 'row',
    backgroundColor: '#3B466C',
    alignItems: 'center',
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
    right: 2,
  },
  CoinIcon: {
    height: 15,
    width: 15,
    margin: 6
  },
  CoinText: {
    fontFamily: fonts.regular,
    color: colors.palette.whiteEA,
    fontSize: 10,
    lineHeight: 12,
    paddingRight: 7,
  },
  MiddleView: {
    height: 100,
    width: 344,
    flexDirection: 'row',
    marginTop: -5
  },
  TargetImage: {
    height: 90,
    width: 90,
    marginLeft: 5,
  },
  TargetHeaderContainer: {
    flexDirection: 'row',
    marginTop: 5,
  },
  TargetHeaderText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.white,
  },
  ArrowIcon: {
    height: 20,
    width: 17,
    marginLeft: 8
  },
  TargetTextBottom: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 10,
    height: 15,
  },
  TargetView: {
    borderRadius: 4,
    height: 24,
    borderColor: colors.palette.yellow0A,
    borderWidth: 1,
    backgroundColor: colors.palette.blue0B3,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    marginRight: 5,
  },
  TargetText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textTransform: 'capitalize',
    fontSize: 12,
    letterSpacing: 0.4,
    lineHeight: 16,
    marginRight: 26
  },
  TargetIconContainer: {
    height: 13,
    width: 18,
    alignSelf: 'center',
    margin: 5,
  },
  HighlightedText: {
    color: colors.palette.redFF8,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12
  },
  TargetsContainer: {
    flexDirection: 'column',
    marginLeft: 10,
    width: 190,
  },
  ProgressContainer: {
    marginLeft: 26,
  },
  ProgressContentContainer: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  EarnText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white,
    marginRight: 2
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
    fontWeight: 'bold'
  },
  UppercaseStyle: {
    textTransform: 'uppercase'
  },
})
