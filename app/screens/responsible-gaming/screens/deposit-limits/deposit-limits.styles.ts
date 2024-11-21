import { Device } from '@baazi-games/rn-utils-device'
import { Colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: Colors): ReturnType<typeof StyleSheet.create> =>
  StyleSheet.create({
    Flex: {
      flex: 1,
      backgroundColor: colors.screenBackgroundColorHigh
    },
    HeaderIcon: {
      height: 24,
      width: 24
    },
    DayLimitInfoIcon: {
      height: 16,
      width: 16
    },
    LimitText: {
      fontSize: 12,
      color: colors.palette.gre7A7
    },
    CommonCardView: {
      paddingHorizontal: 16,
      paddingVertical: 16,
      justifyContent: 'center',
      backgroundColor: colors.cardViewBackgroundColor,
      marginHorizontal: 16,
      borderRadius: 12,
      marginVertical: 16,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8
    } as ViewStyle,

    CardTitle: {
      fontSize: 16,
      fontFamily: fonts.bold,
      color: colors.palette.blue04
    } as TextStyle,

    LimitPerDayView: {
      marginTop: 4,
      flexDirection: 'row',
      alignItems: 'center'
    } as ViewStyle,

    LimitPerDay: {
      marginRight: 2,
      fontSize: 12,
      color: colors.palette.grey646
    } as TextStyle,

    InputContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 28,
      marginBottom: 8,
      paddingVertical: 12,
      paddingHorizontal: 10,
      borderWidth: 1,
      borderColor: colors.palette.black10,
      borderRadius: 8
    } as ViewStyle,

    WithdrawInput: {
      backgroundColor: colors.palette.white,
      marginVertical: 0,
      marginTop: 0,
      flexGrow: 1
    } as ViewStyle,

    InputStyle: {
      fontSize: 20,
      fontFamily: fonts.bold,
      color: colors.palette.black212
    } as TextStyle,

    InputIconView: {
      flexDirection: 'row',
      alignItems: 'flex-start'
    },

    EditIcon: {
      height: 16,
      width: 16
    },

    InputRupeeIconStyle: {
      fontSize: 20,
      fontFamily: fonts.bold,
      color: colors.palette.black212
    },

    CurrentLimit: {
      fontSize: 12,
      fontFamily: fonts.medium,
      color: colors.palette.blue04
    },

    DisabledViewHeight: {
      height: 32
    },

    DisabledView: {
      position: 'absolute',
      top: 70,
      right: 0,
      left: 0,
      bottom: 0,
      backgroundColor: colors.palette.white48,
      padding: 16,
      justifyContent: 'flex-end'
    },

    CooldownDisabledView: {
      top: null
    },

    CooldownRow: {
      flexDirection: 'row',
      paddingVertical: 8,
      paddingHorizontal: 16,
      backgroundColor: colors.palette.yellowF27,
      borderRadius: 8
    },

    CooldownIcon: {
      height: 16,
      width: 16
    },

    CooldownText: {
      color: colors.palette.grey646,
      fontSize: 12,
      fontFamily: fonts.medium
    },

    TimerView: {
      flex: 1,
      alignItems: 'flex-end'
    },

    PaddingZero: {
      paddingHorizontal: 0,
      paddingVertical: 0
    },

    InfoRow: {
      flexDirection: 'row',
      marginLeft: 16,
      marginRight: Device.screenWidth * 0.09,
      marginBottom: 12
    },

    InfoRowText: {
      marginLeft: 6
    },

    BottomAction: {
      width: '100%',
      paddingBottom: 22, // bottom bar ios
      paddingHorizontal: 16,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      backgroundColor: colors.palette.white,
      elevation: 25,
      shadowColor: colors.palette.shadowColor,
      ...(Device.isIOS
        ? {
          shadowOffset: {
            width: 0,
            height: -1
          },
          shadowOpacity: 0.1,
          shadowRadius: 10
        }
        : {})
    },

    cardWithBorderRadius: {
      borderRadius: 16,
      shadowRadius: 16
    },

    DeclarationView: {
      flexDirection: 'row',
      paddingTop: 10,
      paddingBottom: 10,
      marginHorizontal: -16,
      paddingHorizontal: 16,
      backgroundColor: colors.palette.yellowF27
    },

    DeclarationIcon: {
      height: 12,
      width: 12,
      marginRight: 4
    },

    DeclarationText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlign: 'center'
    },

    ActionRow: {
      flexDirection: 'row',
      paddingTop: 16,
      paddingBottom: 12
      // width: '100%',
    } as ViewStyle,

    ButtonStyle: {
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
      borderRadius: 8,
      height: 48
    } as ViewStyle,

    ResetStyle: {
      backgroundColor: colors.palette.white,
      marginRight: 8,
      borderWidth: 1,
      borderColor: colors.palette.blue04
    } as ViewStyle,

    ProceedStyle: {
      backgroundColor: colors.palette.blue04,
      marginLeft: 8
    } as ViewStyle,

    ResetTextStyle: {
      marginRight: 8,
      color: colors.palette.blue04,
      fontSize: 16,
      fontFamily: fonts.medium
    } as TextStyle,

    DisabledResetButtonStyle: {
      borderColor: colors.palette.greyE9E,
      backgroundColor: colors.palette.white
    } as ViewStyle,

    DisabledButtonStyle: {
      borderColor: colors.palette.greyE9E,
      backgroundColor: colors.palette.greyE9E
    } as ViewStyle,

    DisabledResetButtonTextStyle: {
      color: colors.palette.greyE9E
    } as TextStyle,

    DisabledButtonTextStyle: {
      color: colors.palette.white
    } as TextStyle,

    ProceedTextStyle: {
      marginLeft: 8,
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    } as TextStyle,

    AcknowledgeText: {
      color: colors.palette.grey8B,
      fontSize: 10,
      lineHeight: 16,
      textAlign: 'center'
    } as TextStyle,

    TermText: {
      color: colors.palette.blue04,
      fontSize: 10,
      fontFamily: fonts.semibold
    } as TextStyle,

    BodyText: {
      color: colors.palette.greyFC,
      fontSize: 12,
      fontFamily: fonts.medium
    } as TextStyle
  })
