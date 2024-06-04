import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      justifyContent: 'space-between',
      flex: 1
    },
    OfcDetailsRow1: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 16,
    },

    CoinsUsedContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      backgroundColor: colors.palette.yellowDA,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.greyF2,
      paddingVertical: 16,
      paddingHorizontal: 12,
    },

    CashbackContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      backgroundColor: colors.palette.greenFEA,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.greyF2,
      paddingVertical: 16,
      paddingHorizontal: 12,
    },

    StakesContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 16,
      flex: 1,
      marginTop: 9,
      backgroundColor: colors.palette.orangeE9,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.greyF2,
      paddingVertical: 16,
      paddingHorizontal: 12,
    },

    CoinsIcon: {
      width: 32,
      height: 32,
      marginRight: 8,
    },
    CoinsValue: {
      color: colors.palette.black212,
      fontFamily: fonts.bold,
      fontSize: 16,
      textTransform: 'capitalize'
    },
    FontRegular: {
      fontFamily: fonts.regular
    },
    CoinsText: {
      color: colors.palette.black80,
      fontSize: 12,
    },
    FirstRowGap: {
      width: 8,
    },
    Separator: {
      marginTop: 24,
      backgroundColor: colors.palette.greyF2,
      height: 1,
      width: '100%',
    },
  })
