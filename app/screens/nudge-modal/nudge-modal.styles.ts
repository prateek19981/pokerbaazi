import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_WIDTH } from '../poker-tables/poker-modals/constants'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({

    ModalStyle: {
      overflow: 'hidden',
    } as ViewStyle,

    Modal: {
      justifyContent: 'flex-end',
      overflow: 'hidden',
      position: 'absolute',
      bottom: Device.isIOS ? 0 : -20,
    }as ViewStyle,

    OfcContainer: { justifyContent: 'flex-end', flex: 1 }as ViewStyle,
    Header: {
      justifyContent: 'center',
      paddingBottom: 11,
      paddingTop: 8,
      backgroundColor: colors.palette.transparent,
      borderTopLeftRadius: 100,
      borderTopRightRadius: 100,
    } as ViewStyle,

    BlurView: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      borderTopLeftRadius: 26,
      borderTopRightRadius: 26,
    },

    LottieView: {
      alignSelf: 'center',
      height: 80,
      width: 80,
      padding: 0,
    } as ViewStyle,

    SuccessLottieView: {
      alignSelf: 'center',
      height: 80,
      width: 80,
      padding: 0,
      transform: [{ scale: 2 }]
    } as ViewStyle,

    Nudge: {
      alignSelf: 'center',
      backgroundColor: colors.palette.black00,
      borderRadius: 5,
      height: 4,
      width: 50,
    } as ViewStyle,

    parentView: {
      flexGrow: 1,
      justifyContent: 'flex-end',
      height: Device.screenHeight,
    } as ViewStyle,
    Container: {
      borderTopLeftRadius: 26,
      borderTopRightRadius: 26,
      width: POPUP_WIDTH,
      marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
      backgroundColor: colors.palette.white,
      overflow: 'hidden',
      maxHeight: Device.screenHeight * 80 / 100,
      alignContent: 'center',
      justifyContent: 'flex-end',
    } as ViewStyle,

    ContainerBlur: {
    // backgroundColor: colors.palette.transparent,
    }as ViewStyle,

    PaymentStatusText: {
      fontSize: 16,
      color: colors.palette.black212,
      fontFamily: fonts.semibold,
      marginTop: 8,
      alignSelf: 'center',
      lineHeight: 20,
      letterSpacing: 0.24
    } as TextStyle,

    PaymentDateText: {
      fontSize: 14,
      color: colors.palette.gre7A7,
      fontFamily: fonts.regular,
      marginTop: 4,
      alignSelf: 'center',
      lineHeight: 20,
      letterSpacing: 0.21
    } as TextStyle,

    pendingMsgParentContainer: {
      borderRadius: 8,
      paddingHorizontal: 16,
      paddingVertical: 10,
      marginHorizontal: 16,
      backgroundColor: colors.palette.orange242,
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginTop: 12,
      flexDirection: 'row',
    }as ViewStyle,

    AlignStart: { alignItems: 'flex-start' } as ViewStyle,
    Width75: { width: '75%' } as ViewStyle,
    Width100: { width: '100%' } as ViewStyle,
    DepositIdContainer: { flexDirection: 'row', alignItems: 'center' }as ViewStyle,
    LeftAlignText: { textAlign: 'left' }as TextStyle,
    pendingMsgText: {
      fontSize: 12,
      color: colors.palette.grey373,
      fontFamily: fonts.regular,
      textAlign: 'center',
      lineHeight: 18,
      letterSpacing: 0.018,
      width: '100%'

    } as TextStyle,

    FailedTxnID: {
      fontSize: 12,
      color: colors.palette.grey373,
      fontFamily: fonts.semibold,
      textAlign: 'center',
      lineHeight: 18,
      letterSpacing: 0.018,
    } as TextStyle,

    DashContainer: {
      flexDirection: 'row',
      overflow: 'hidden',
      marginTop: 8,
      marginBottom: 8
    } as ViewStyle,

    Timer: {
      borderWidth: 1,
      borderRadius: 8,
      borderColor: colors.palette.redF27,
      backgroundColor: colors.palette.redFFF,
      paddingHorizontal: 12,
      paddingVertical: 5,
      marginLeft: 16,
      // width: 69,
      justifyContent: 'center',
      alignItems: 'center',

    },

    TimerText: {
      color: colors.palette.redF27,
      fontSize: 12,
    },

    UserInteractionSubTitle: {
      marginTop: 4,
      flexDirection: 'row',
      alignItems: 'center',
    },
    TransactionNumber: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginRight: 4,
    },

    CopiedText: {
      color: colors.palette.gre7A7,
      fontSize: 12,
      marginStart: 6
    },
    CopyButtonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginStart: 6
    },

    AmountDetailsSeparator: {
      marginVertical: 16,
      height: 1,
      width: '100%',
      borderColor: colors.palette.black10,
      borderStyle: 'dashed',
      borderWidth: 1,
    },

    PaymentDetails: {
      marginLeft: 60,
    },

    ModalContainer: { maxHeight: '100%' },
    RevertedIcon: {
      marginRight: 8,
      alignSelf: 'center'
    },

    ViewDetailContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 6,
      flexDirection: 'row',
      marginVertical: 6
    } as ViewStyle,

    ViewDetailText: {
      fontFamily: fonts.semibold,
      fontSize: 12,
      color: colors.palette.black80,
      marginRight: 4
    } as TextStyle,

    RightArrowIcon: {
      marginLeft: 12,
      height: 18,
      width: 20,
      marginTop: 10,
    } as ViewStyle,

    CarousalContainer: {
      position: 'absolute',
      bottom: 0
    } as ViewStyle,

    PaginationDots: {
      position: 'absolute',
      bottom: Device.isIOS ? Device.insetBottom + 4 : Device.insetBottom + 28,
      right: 0,
      left: 0,
    } as ViewStyle,
    StepperParentContainer: { marginVertical: 10, marginHorizontal: 20, borderWidth: 1, borderRadius: 8, borderColor: colors.palette.blue67 } as ViewStyle,
    ProcessedTextContainer: { flexDirection: 'row', backgroundColor: colors.palette.orange242, paddingVertical: 11, justifyContent: 'center', alignItems: 'center' } as ViewStyle,
    ProcessedText: { lineHeight: 18, letterSpacing: 0.021, fontSize: 14, fontFamily: fonts.regular, color: colors.palette.grey373 } as TextStyle,
    ProcessedDateText: { lineHeight: 18, letterSpacing: 0.021, fontSize: 14, fontFamily: fonts.semibold, color: colors.palette.redF27 } as TextStyle,

    StepperContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginHorizontal: 40,
      marginTop: 14,
      alignContent: 'flex-start',
    } as ViewStyle,

    CheckContainer: { flex: 1 / 5, alignItems: 'center' } as ViewStyle,
    StatusContainer: {
      marginTop: 8,
      marginBottom: 14,
      marginHorizontal: 14,
      flexDirection: 'row',
      justifyContent: 'space-between'
    } as ViewStyle,
    StatusText: { fontSize: 12, color: colors.palette.green0F, fontFamily: fonts.medium, letterSpacing: 0.018, width: 80, textAlign: 'center' } as TextStyle,
    StatusLine: { height: 2, backgroundColor: colors.palette.green0F, flex: 5 / 5, top: 10 } as ViewStyle,
    BottomCTAContainer: {
      paddingTop: 16,
      paddingHorizontal: 8,
      paddingBottom: 50,
      flexDirection: 'row',
      backgroundColor: colors.palette.whiteF9,
    } as ViewStyle,

    RepeatButton: {
      flex: 1,
      backgroundColor: colors.palette.blue67,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 16,
      minHeight: 48
    },

    TransactionIdContainer: { marginVertical: 10, backgroundColor: colors.palette.white } as ViewStyle,

    DetailCTAContainer: {
      paddingHorizontal: 8,
      paddingBottom: 50,
      flexDirection: 'row',
      backgroundColor: colors.palette.whiteF9,
      marginTop: 18
    } as ViewStyle,

    DetailButton: {
      flex: 1,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.blue67,
      borderWidth: 1,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 8,
      minHeight: 48
    },
    RepeatText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    },
    DetailText: {
      color: colors.palette.blue67,
      fontSize: 16,
      fontFamily: fonts.medium
    },

    InvoiceButton: {
      flex: 1,
      borderColor: colors.palette.blue67,
      borderWidth: 1,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 8,
      minHeight: 48
    },
    InvoiceText: {
      color: colors.palette.blue67,
      fontSize: 16,
      fontFamily: fonts.medium
    },
    Dash: {
      height: 1,
      width: 5,
      backgroundColor: colors.palette.greyD0,
      marginRight: 3
    } as ViewStyle,
    RevertContainer: {
      flex: 1,
      paddingBottom: 50,
    },
    RevertMessageContainer: {
      paddingBottom: 4,
    },
    PaddingReset: {
      paddingTop: 0,
      paddingHorizontal: 0,
    },
    RevertMsgText: {
      textAlign: "center",
      fontFamily: fonts.medium,
      fontSize: 12,
      paddingVertical: 8,
      paddingHorizontal: 16,
      color: colors.palette.blue04,
    }
  })
