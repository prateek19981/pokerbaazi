import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => {
  return StyleSheet.create({
    ModalContainerStyle: {
      flexDirection: 'row',
      position: 'absolute',
      top: 105,
    },
    Container: {
      flexDirection: 'row'
    },
    Background: {
      width: 314,
    },
    InnerContainer: {
      margin: 21,
    },
    TopContainer: {
      flexDirection: 'row',
    },
    MoneyBagIcon: {
      height: 40,
      width: 40
    },
    HeaderText: {
      fontFamily: fonts.medium,
      fontSize: 16,
      color: colors.palette.blueF4,
      marginHorizontal: 10,
      marginVertical: 10
    },
    SubText: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.grey6B7,
    },
    ProgressContainer: {
      marginTop: 16
    },
    ProgressContentContainer: {
      marginTop: 8,
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
    },
    EarnText: {
      fontFamily: fonts.medium,
      fontSize: 10,
      color: colors.palette.white,
    },
    InProgressMoneyCoin: {
      width: 12,
      height: 12,
    },
    CoinIconContainer: {
      height: 10
    },
    InProgressMoreCoinText: {
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 12,
      color: colors.palette.white,
      marginLeft: 2,
    },
    MilestoneRewards: {
      marginTop: 23,
    },
    MilestoneRewardHeader: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.greyE9E
    },
    PrizeContainer: {
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: colors.palette.brownFF,
      borderRadius: 4,
      backgroundColor: colors.palette.brown6C,
      marginHorizontal: 0
    } as ViewStyle,
    MoneyIcon: {
      width: 18,
      height: 13,
    },
    PrizeText: {
      fontSize: 12,
    },
    TourneyDate: {
      color: colors.palette.greyB0B
    },
    ClaimButton: {
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.green44A,
      marginTop: 20,
      borderRadius: 5,
    },
    ClaimText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 16
    },
    ArrowContainer: {
      height: 33,
      width: 13,
      backgroundColor: colors.palette.blue165,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 18,
    },
    ArrowIcon: {
      height: 7.98,
      width: 4.57
    }
  })
}
