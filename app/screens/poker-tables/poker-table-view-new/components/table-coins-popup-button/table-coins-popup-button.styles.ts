import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => {
  return StyleSheet.create({
    Container: {
      position: 'absolute',
      top: 120,
      zIndex: 1,
      flexDirection: 'row',
      height: 32,
    },
    MoneyBagIconContainer: {
      height: 40,
      width: 40,
      left: 14,
      borderWidth: 1,
      borderColor: colors.palette.blue165,
      zIndex: 1,
      backgroundColor: colors.palette.black,
      borderRadius: 100,
      alignItems: 'center',
      justifyContent: 'center',
    },
    MoneyBagIcon: {
      height: 25,
      width: 25
    },
    InnerContainer: {
      marginLeft: 0,
      paddingHorizontal: 5
    },
    CoinsToEarn: {
      color: colors.palette.blue165,
      fontFamily: fonts.regular,
      fontSize: 10,
      marginTop: 4
    },
    EarnedCoins: {
      fontFamily: fonts.medium,
      fontSize: 10,
      color: colors.palette.white,
      marginBottom: 2
    },
    ProgressContainer: {
      backgroundColor: colors.palette.blue0c,
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignSelf: 'center',
      flexGrow: 2,
      marginTop: 5,
      maxWidth: 100
    },
    ArrowContainer: {
      height: 33,
      width: 13,
      backgroundColor: colors.palette.blue165,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginTop: 5,
    },
    ArrowIcon: {
      height: 7.98,
      width: 4.57,
      transform: [{ rotate: '180deg' }]
    },
    Progress: {
      width: '100%'
    },
    ArrowButton: {
      alignSelf: 'center',
      marginLeft: 0
    }
  })
}
