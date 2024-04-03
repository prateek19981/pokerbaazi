import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean, carousalVisible: boolean) => StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end'
  },

  CarousalContainer: {
    // position: 'absolute',
    // bottom: Device.isIOS ? Device.insetBottom + 54 : 68,
    marginBottom: carousalVisible ? 0 : 13,
    flex: 1,
    // justifyContent: 'center',
    paddingBottom: 4
  } as ViewStyle,

  NudgeIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    marginRight: 18,
    padding: 8,
    backgroundColor: colors.palette.whiteF9,
    borderRadius: 8
  },

  CloseIcon: {
    height: 18,
    width: 18,
    marginRight: 9,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.greyA6A,
    borderRadius: 9,
  } as ViewStyle,

  ArrowIcon: {
    height: 20,
    width: 20,
  },

  ShadowStyle: {
    shadowOpacity: Device.isIOS ? 0.1 : 0.02,
  } as ViewStyle,

  NudgeWrapper: {
    // flex: 1,
    flexDirection: 'row',
  } as ViewStyle,

  NudgeContainer: {
    marginTop: 20,
    // paddingVertical: 8,
    width: Device.screenWidth - 32,
    height: 61,
    marginLeft: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    borderColor: isDark ? colors.palette.black00 : colors.palette.greyE9E,
    borderWidth: 0.8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  CenteredRow: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  NudgeTextContainer: {
    justifyContent: 'center',
    flex: 1
  } as ViewStyle,

  NudgeTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },

  PaymentNudgeTitle: {
    fontFamily: fonts.medium,
    color: colors.palette.black212,
    marginRight: 2
  } as TextStyle,

  PaymentNudgeDesc: {
    fontSize: 12,
    color: colors.palette.grey70
  } as TextStyle,

  NudgeAmount: {
    color: colors.palette.redD5,
    fontFamily: fonts.medium
  },

  TdsModal: {
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.whiteO1,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 30,
    paddingHorizontal: 16
  },

  Dragger: {
    backgroundColor: isDark ? colors.palette.white : colors.palette.black00,
    height: 3,
    width: 53,
    marginTop: 6,
    borderRadius: 16,
    alignSelf: 'center'
  },

  TdsDeductionDetailContainer: {
    backgroundColor: colors.palette.whiteF9,
    padding: 16,
    flexDirection: 'row',
    marginTop: 26,
    borderRadius: 8
  },

  TdsDeductionDetailItem: {
    flex: 1
  },

  Separator: {
    width: 1,
    height: '100%',
    backgroundColor: colors.palette.black10,
    marginHorizontal: 20
  },

  TdsDeductionAmount: {
    color: colors.palette.redF27,
    fontSize: 18,
    fontFamily: fonts.semibold
  },

  TdsDeductionText: {
    color: colors.palette.black212,
    fontSize: 14,
    marginTop: 8
  },

  TdsCarriedForwardAmount: {
    color: colors.palette.green4E,
    fontSize: 18,
    fontFamily: fonts.semibold
  },

  TdsText: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.black272,
    marginTop: 24
  },

  TdsSubText: {
    color: colors.palette.greyFC,
    marginTop: 24
  },

  BottomCtaContainer: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },

  SkipButton: {
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.palette.black020,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    flex: 1,
    marginRight: 8
  },
  SkipText: {
    color: colors.palette.black00,
    fontSize: 16
  },

  OkButton: {
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    flex: 1
  },
  OkText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },

})
