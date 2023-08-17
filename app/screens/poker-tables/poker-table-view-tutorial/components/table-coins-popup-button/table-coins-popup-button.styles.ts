import { StatusBar, StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any) => {
  return StyleSheet.create({
    Container: {
      position: 'absolute',
      zIndex: 1,
      flexDirection: 'row',
    },
    CashGameContainerPosition: {
      top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 60,
    },
    AOFContainerPosition: {
      top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 120,
    },
    MoneyBagIconContainer: {
      height: 40,
      width: 40,
      left: 14,
      borderWidth: 1,
      zIndex: 1,
      backgroundColor: colors.palette.black,
      borderRadius: 100,
      alignItems: 'center',
      justifyContent: 'center',
    },
    MoneyBagIcon: {
      height: 24,
      width: 24
    },
    CoinsToEarn: {
      color: colors.palette.blue165,
      fontFamily: fonts.regular,
      fontSize: 10,
      marginTop: Device.isAndroid ? 1 : 3,
    },
    EarnedCoins: {
      fontFamily: fonts.medium,
      fontSize: 10,
      color: colors.palette.white,
      marginTop: Device.isAndroid ? -1.5 : 0
    },
    ProgressContainer: {
      height: 34,
      width: 100,
      flexDirection: 'row',
      marginTop: 3
    },
    ArrowContainer: {
      height: 34,
      width: 13,
      backgroundColor: colors.palette.blue165,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ArrowIcon: {
      height: 7.98,
      width: 4.57,
      transform: [{ rotate: '180deg' }]
    },
    Progress: {
      marginLeft: -15
    },
    InnerContainer: {
      justifyContent: 'space-between',
      flex: 1,
      backgroundColor: colors.palette.blue0c,
      paddingLeft: 20
    },
    LottieContainer: {
      height: 40,
      width: 140
    },
    MilestoneAchieved: {
      color: colors.palette.yellowFFC0,
      fontFamily: fonts.regular,
      fontSize: 10,
      marginTop: Device.isAndroid ? 1 : 3,
      alignSelf: 'center'
    },
    Confetti: {
      height: 65,
      width: 65,
      position: 'absolute',
      zIndex: 10,
    }
  })
}
