import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      justifyContent: 'space-between',
      flex: 1
    },
    BonusRewardDetailsContainer: {
      borderRadius: 8,
      marginHorizontal: 16,
      borderWidth: 0.5,
      borderColor: colors.palette.yellow46,
      backgroundColor: colors.palette.yellowF3
    },

    RAFDetails: {
      color: colors.palette.grey373,
      lineHeight: 18,
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlign: 'center'
    },

    RewardDeatilsBg: {
      borderColor: colors.palette.brown7C,
      backgroundColor: colors.palette.whiteCF0
    },

    RewardsValue: {
      color: colors.palette.brown7C
    },

    BonusRewardDetails: {
      padding: 16,
      alignItems: 'center'
    },

    BonusDetailTitle: {
      color: colors.palette.grey373,
      lineHeight: 21
    },

    BonusDetailValue: {
      color: colors.palette.orangeD1,
      lineHeight: 21,
      fontFamily: fonts.medium
    },

    BonusDetailsExtra: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 9,
      marginBottom: 16,
      marginHorizontal: 16
    },

    BonusExttaDetailTitle: {
      color: colors.palette.black212,
      fontSize: 16,
      lineHeight: 21,
      flex: 1
    },

    BonusExttaDetailValue: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium,
      lineHeight: 24
    },

    CashbackDashedSeparator: {
      color: colors.palette.black10,
      marginHorizontal: 16
    },

    MarginTop: {
      marginTop: -7
    },

    Separator: {
      marginTop: 24,
      backgroundColor: colors.palette.greyF2,
      height: 1,
      width: '100%'
    },
    DetailContainerStyle: {
      marginTop: 4
    }
  })
