import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { LEADERBOARD_INFO_COLOR_CONFIG } from '@constants'

export const makeStyles = (colors: any, isDark: boolean, stake?: string) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stake]?.containerBack,
    },
    HeaderContainer: {
      backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stake]?.headerColor,
    } as ViewStyle,
    LeaderboardInfoSection: {
      alignContent: 'center',
      borderBottomWidth: 0.5,
      borderColor: isDark ? colors.palette.transparent : colors.palette.grey,
    } as ViewStyle,

    LeaderboardInfoText: {
      fontSize: 12,
      color: colors.palette.whiteEA,
      // alignSelf: 'baseline',
      textAlign: 'center'
    } as TextStyle,

    LeaderboardInfoTextDate: {
      fontFamily: fonts.medium,
      textAlign: 'center',
      fontSize: 13,
      lineHeight: 18,
      color: isDark ? colors.palette.green22 : colors.palette.green04,
    } as TextStyle,

    LeaderboardUpdateView: {
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'baseline',
      backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stake]?.infoBack,
      height: 24,
      width: 24,
      borderRadius: 12,
    },
    IosInfoContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stake]?.infoBack,
      height: 24,
      width: 24,
      borderRadius: 12,
      alignSelf: 'baseline'
    },
    InfoAndButtonsContainer: {
      position: 'absolute',
      top: (Device.isIOS ? 44 : 50) + Device.statusBarHeight + 5,
      left: 5,
      width: '100%',
      zIndex: 1,
    },
    LeaderboardUpdateText: {
      textAlign: 'center',
      fontSize: 10,
      lineHeight: 15,
      color: isDark ? colors.palette.greyB3 : colors.palette.black5F,
      marginRight: 6,
    } as TextStyle,

    SelectLeaderboard: {
      textAlign: 'center',
      fontSize: 12,
      lineHeight: 17,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    } as TextStyle,

    SelectLeaderboardNext: {
      textAlign: 'right',
      fontSize: 12,
      width: 60,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    } as TextStyle,

    SelectLeaderboardPrevious: {
      textAlign: 'left',
      fontSize: 12,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
      width: 60,
    } as TextStyle,

    ListHeaderContainer: {
      flex: 1,
      marginBottom: 15,
    } as ViewStyle,

    floatView: {
      height: 56,
      borderRadius: 6,
      justifyContent: 'center',
      alignItems: 'center',
      alignContent: 'center'
    } as ViewStyle,

    ModalIcon: {
      alignItems: 'center',
      position: 'absolute',
      right: 0,
      left: 0,
      zIndex: 1,
    } as ViewStyle,

    ModalInfoContainer: {
      marginTop: 38,
      backgroundColor: colors.palette.white,
      marginHorizontal: 16,
      borderRadius: 16,
    } as ViewStyle,

    ModalInfoInnerContainer: {
      marginTop: 50,
      marginBottom: 30,
      marginHorizontal: 24,
      minHeight: Device.verticalScale(100),
      justifyContent: 'space-between',
    } as ViewStyle,

    ModalHeading: {
      fontFamily: fonts.medium,
      color: colors.palette.black00,
      fontSize: 18,
      lineHeight: 21,
      marginBottom: 12,
      textAlign: 'center',
    } as TextStyle,

    ModalFD: {
      flexDirection: 'row',
    },

    ButtonContainer: {
      marginTop: 24,
      height: 41,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
      backgroundColor: colors.palette.blue04,
    } as ViewStyle,

    OkText: {
      fontFamily: fonts.regular,
      color: colors.palette.white,
      fontSize: 16,
    } as TextStyle,

    infoTextView: {
      marginTop: 16,
      width: 268,
    } as ViewStyle,

    ModalLabel: {
      fontSize: 12,
      lineHeight: 17,
      color: colors.palette.greyB3,
      fontFamily: fonts.regular,
      textAlign: 'left',
    } as TextStyle,

    ModalValue: {
      fontSize: 15,
      lineHeight: 21,
      color: colors.palette.greyFC,
      fontFamily: fonts.regular,
      textAlign: 'left',
    } as TextStyle,

    IosPickerContainer: {
      backgroundColor: colors.palette.white,
      position: 'absolute',
      bottom: 0,
      width: '100%',
    } as ViewStyle,

    IosPickerHeaderContainer: {
      backgroundColor: colors.palette.whiteF8,
      height: 44,
      justifyContent: 'space-between',
      padding: 9,
      flexDirection: 'row',
    } as ViewStyle,

    PickerType: {
      fontSize: 15,
      color: colors.palette.grey8B,
      paddingLeft: 11,
    } as TextStyle,

    DoneButton: {
      fontSize: 15,
      color: colors.palette.blueAFF,
    } as TextStyle,

    DatePickerContainer: {
      padding: 15,
      paddingBottom: 0,
    } as ViewStyle,

    DatePickerModalStyle: {
      justifyContent: 'center',
    } as ViewStyle,

    ErrorMessageImageSize: {
      height: 72,
      width: 72,
    } as ViewStyle,

    PickerStyle: {
      width: 230,
    },

    PromptStyle: {
      fontSize: 14,
    },

    PickerItemStyle: {
      fontSize: 16,
    },

    FilterContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    } as ViewStyle,

    FilterButtonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    PreviousIconContainer: {
      padding: 3,
      backgroundColor: colors.background,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      width: 30,
      height: 30,
      marginHorizontal: 5,
    } as ViewStyle,
    NextIconContainer: {
      padding: 3,
      backgroundColor: colors.background,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      width: 30,
      height: 30,
      transform: [{ rotate: '180deg' }],
    } as ViewStyle,
    buttonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      // paddingRight: 15,
      paddingHorizontal: 5,
      paddingRight: 10,
      position: 'absolute',
      marginTop: 220,
      width: '100%'
    },
    DateContainer: {
      width: '100%',
    },
    InfoAndButtonsContainerMargin: {
      marginTop: 100
    }
  })
