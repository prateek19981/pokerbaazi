import { fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Header: {
      backgroundColor: colors.transparent,
    },
    ExpiringContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    CloseIcon: {
      width: 12,
      height: 12,
      marginRight: 4,
    },
    ExpiringText: {
      textAlign: 'center',
      color: colors.palette.redFEB,
    },
    ExpiryText: { color: colors.palette.redFFF },
    TargetCoinContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.palette.blue036,
      height: 29,
      paddingHorizontal: 10,
      borderRadius: 4,
    },
    TargetCoinImage: {
      width: 16,
      height: 16,
    },
    TargetText: {
      fontSize: 14,
      lineHeight: 16.8,
      color: colors.palette.white,
      marginLeft: 4,
    },
    PrizeText: {
      fontSize: 14,
      lineHeight: 16.8,
      color: colors.palette.greyE9E,
      textAlign: 'center',
    } as TextStyle,

    Flex: {
      flex: 1,
    } as ViewStyle,

    MarginTop: {
      marginTop: 29,
    },

    PrizeContainer: {
      marginTop: 4,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    } as ViewStyle,

    CashImage: {
      width: 36,
      height: 32,
    } as ImageStyle,

    ClaimText: {
      fontSize: 32,
      lineHeight: 38.4,
      color: colors.palette.white,
      fontFamily: fonts.semibold,
      marginLeft: 6,
      textAlign: 'center',
    } as TextStyle,

    CountNum: {
      color: colors.palette.white,
      fontSize: 14,
      lineHeight: 16.8,
      textAlign: 'center',
    } as TextStyle,

    CountText: {
      color: colors.palette.greyE9E,
      fontFamily: fonts.medium,
    } as TextStyle,

    ClaimView: {
      width: 50,
      height: 1,
      backgroundColor: colors.palette.grey037,
      alignSelf: 'center',
      marginVertical: 8,
    } as ViewStyle,

    ScrollView: {
      marginTop: 79,
    } as ViewStyle,

    DetailView: {
      width: '100%',
      height: 60,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.palette.blue0719,
      marginTop: 16,
    } as ViewStyle,

    CoinText: {
      fontSize: 16,
      lineHeight: 20,
      fontFamily: fonts.medium,
      color: colors.palette.white,
    } as TextStyle,

    ClaimDetailView: {
      margin: 20,
      zIndex: -1,
    } as ViewStyle,

    HeaderBg: {
      width: Device.screenWidth - 44,
      justifyContent: 'center',
      alignItems: 'center',
      height: 24,
      backgroundColor: colors.palette.red821,
      alignSelf: 'center',
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
    },

    ArcBg: {
      width: Device.screenWidth,
      height: (73.4 * Device.screenHeight) / 100,
      top: -90,
    },
    MainBg: {
      width: Device.screenWidth - 32,
      height: 219,
      alignSelf: 'center',
      marginTop: 24,
    },
  })
