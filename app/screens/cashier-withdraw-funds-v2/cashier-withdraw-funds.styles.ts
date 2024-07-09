import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Flex1: {
      flex: 1,
    } as ViewStyle,
    Flex: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
    } as ViewStyle,
    SettingsIconContainer: {
      padding: 5,
    },
    HeaderSettingsIconBackgroundColor: {
      backgroundColor: isDark ? colors.palette.black212 : colors.palette.blue54,
    },
    ProgressContainer: {
      alignSelf: 'center',
      marginBottom: 20,
    } as ViewStyle,
    Progress: {
      backgroundColor: isDark ? colors.palette.blueF7 : colors.palette.blue2FF,
    } as ViewStyle,
    SectionContainer: {
      paddingVertical: 8,
    } as ViewStyle,
    OthersSectionContainer: {
      paddingVertical: 8,
      alignSelf: 'baseline',
    } as ViewStyle,

    ButtonContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    SimpleText: {
      color: isDark ? colors.palette.greyA6A : colors.palette.black80,
    } as TextStyle,
    UpiBannerContainer: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyF3F,
      paddingVertical: 16,
    } as TextStyle,

    UpiHeadingContainer: {
      marginLeft: 14,
    },
    UpiTitle: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      lineHeight: 22,
      fontFamily: fonts.medium,
    },
    UpiSubTitle: {
      marginRight: 4,
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      fontSize: 12,
      textAlign: 'center',
    },
    UpiBannerText: {
      color: isDark ? colors.palette.white : colors.palette.black,
      paddingHorizontal: 10,
    } as TextStyle,
    Divider: {
      padding: 0.4,
      backgroundColor: isDark ? colors.palette.white20 : colors.palette.white,
    } as ViewStyle,
    DividerMargin: {
      marginVertical: 10,
      backgroundColor: isDark ? colors.palette.grey373 : colors.palette.grey9FD,
    },
    AccountNoContainer: {
      marginVertical: 4,
      flexDirection: 'row',
      alignItems: 'center',
    },
    AccountNoDot: {
      fontSize: 20,
      color: isDark ? colors.palette.greyBDB : colors.palette.black00,
      letterSpacing: 2,
    },
    HeaderStyle: {
      borderBottomWidth: 0,
      paddingHorizontal: 21,
      borderBottomColor: Device.isSchool ? colors.palette.grey4E4 : colors.palette.white,
      paddingTop: Device.statusBarHeight,
      height: (Device.isIOS ? 44 : 50) + Device.statusBarHeight,
    } as ViewStyle,
    AbsoluteCenter: {
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      elevation: 7,
    } as ViewStyle,
    SupportMailText: {
      color: colors.palette.blue67,
      fontFamily: fonts.medium,
    } as TextStyle,

    ButtonIconPosition: {
      marginLeft: 6,
    } as ViewStyle,
    WithdrawalCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center',
    },
    FooterImage: {
      width: 222,
      height: 47,
      alignSelf: 'center',
      marginVertical: 30,
    } as ImageStyle,
    PaddingBottom: {
      height: 100,
    } as ViewStyle,

    TDSNudgeAmount: {
      color: colors.palette.redF27,
      fontFamily: fonts.medium,
    },

    TdsButtonTextContainer: {
      marginLeft: 20,
      justifyContent: 'center',
      flex: 1,
    },

    TdsOtherGreyStaticText: {
      color: colors.customButtonTextColor,
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.regular,
      marginBottom: 2,
    } as TextStyle,

    TdsOtherGreySubText: {
      color: colors.palette.grey646,
      fontSize: 10,
      lineHeight: 12,
      fontFamily: fonts.regular,
    } as TextStyle,
  })
