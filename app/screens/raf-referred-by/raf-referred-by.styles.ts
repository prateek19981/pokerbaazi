import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Icon: {
      height: '100%',
      width: '100%'
    },

    Container: {
      flexGrow: 1,
      backgroundColor: colors.palette.white,
    } as ViewStyle,

    ScrollContainer: {
      flex: 0,
      paddingBottom: 40,
    } as ViewStyle,

    RewardsAmountText: {
      fontSize: 20,
      lineHeight: 30,
      color: colors.palette.yellowF7,
      fontFamily: fonts.bold,
    } as TextStyle,

    RewardsBannerText: {
      color: colors.palette.white,
      fontFamily: fonts.semibold,
    } as TextStyle,

    FAQTitle: {
      alignSelf:'flex-start',
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.bold,
      color: colors.palette.black212,
      marginLeft: 16,
      marginTop: 24
    } as TextStyle,

    InformationContainer: {
      paddingBottom: 24,
      backgroundColor: colors.palette.blueF4,
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24
    } as ViewStyle,

    ReferrerContainer: {
      flexDirection: 'row',
      marginTop: 16,
      alignSelf:"center",
      alignItems: "center",
    } as ViewStyle,

    ReferrerAvatar: {
      height: 32,
      width: 32,
      borderRadius: 20,
    } as ViewStyle,

    ReferrerAvatarExpired: {
      height: 40,
      width: 40,
      borderRadius: 20,
    } as ViewStyle,

    ReferrerTextContainer: {
      marginLeft: 8,
      alignSelf:'center',
    } as ViewStyle,

    ReferrerText: {
      fontSize: 14,
      fontFamily: fonts.medium,
      lineHeight: 18
    } as TextStyle,

    ExpiredTag: {
      backgroundColor: colors.palette.orange248,
      borderRadius: 4,
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
      paddingHorizontal: 4,
      height:16,
      alignSelf: 'flex-start'
    } as ViewStyle,

    ExpiredTagRed: {
      backgroundColor: colors.palette.redD515,
      borderRadius: 4,
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
      paddingHorizontal: 4,
      height:16,
      alignSelf: 'flex-start'
    } as ViewStyle,

    ExpiredText: {
      marginLeft: 4,
      fontSize: 9,
      // lineHeight: 9,
      fontFamily: fonts.medium,
    } as TextStyle,

    ExpiredDays: {
      fontFamily: fonts.bold,
      color: colors.palette.redF27
    } as TextStyle,

    ExpiredDaysRed: {
      fontFamily: fonts.bold,
      color: colors.palette.redD5
    } as TextStyle,

    MaxLimitTextContainer: {
      width: Device.windowWidth-32, 
      backgroundColor: colors.palette.redD515,
      marginHorizontal: 16,
      marginTop: 16,
      padding: 8,
      paddingHorizontal: 16,
      borderRadius: 24,
      marginBottom:-8
    },
    
    MaxLimitText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 12,
      textAlign:'center' ,
      color: colors.palette.redD5,  
    },
  
  })
