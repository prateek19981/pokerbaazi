import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    height: 100,
    margin: 16,
    backgroundColor: colors.palette.blue191,
    borderRadius: 12,
    overflow: 'hidden'
  },
  DateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 24,
    alignItems: 'center'
  },
  TnCText: {
    fontSize: 10,
    color: colors.palette.greyF2,
    textDecorationLine: 'underline'
  },
  EndsIn: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  },
  HighlightedText: {
    color: colors.palette.redF27
  },
  TitleAndProgressContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 48
  },
  ProgressContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    height: 32,
    width: 32
  },
  Progress: {
    color: colors.palette.white,
    fontSize: 12
  },
  TitleContainer: {
    flex: 3,
    marginRight: 10
  },
  Title: {
    fontSize: 12,
    color: colors.palette.white
  },
  Button: {
    height: 24,
    backgroundColor: colors.palette.lightblue,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    width: 90
  },
  ButtonText: {
    fontSize: 12,
    color: colors.palette.white
  },
  Text: {
    fontSize: 14,
    color: colors.palette.white

  },
  PrizeAndLottieContainer: {
    height: 28,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  CoinLottie: {
    height: 20,
    width: 20,
    marginRight: 10
  },
  EarnedMoney: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  Money: {
    fontSize: 14,
    color: colors.palette.orange,
    fontFamily: fonts.bold,
    letterSpacing: 0.21
  },
  ViewAllButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  ArrowIcon: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 5
  },
  CircularProgress: {
    position: 'absolute',
  },
  InnerContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  Uppercase: {
    textTransform: 'uppercase',
    marginRight: 3
  },
  ToolTipContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  ToolTipContent: {
    fontSize: 10,
    color: colors.palette.white,
    letterSpacing: 0.4,
    paddingHorizontal: 5,
  },
  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderWidth: 1,
    borderColor: colors.palette.blueA62
  } as ViewStyle,
  DummyView: {
    opacity: 0,
    position: 'absolute',
  }
})
