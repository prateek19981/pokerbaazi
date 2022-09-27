import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth
const TAB_WIDTH = width / 4
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2
export const styles = StyleSheet.create({

  BackgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },

  RefreshControl: {
    backgroundColor: colors.palette.blue67
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  TabBarStyle: {
    elevation: 4.5,
    height: 43,
    backgroundColor: colors.palette.white,
    borderRadius: 0,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 10
  } as ViewStyle,

  IndicatorStyle: {
    height: 2,
    width: TAB_INDICATOR_WIDTH,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: TAB_INDICATOR_MARGIN,
  } as ViewStyle,

  Wrapper: {
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
  } as ViewStyle,

  TopContainer: {
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
  } as ViewStyle,

  InputContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    padding: 0,
    marginHorizontal: 20,
    marginVertical: 10,
    alignItems: 'center'
  } as ViewStyle,

  InitialLayout: {
    width,
    height: 43,
  },

  LabelStyle: {
    fontSize: 12,
    lineHeight: 17,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: fonts.regular,
    textTransform: 'capitalize',
    width: width / 4,
    textAlign: 'center'
  } as TextStyle,

  ForgotPasswordView: {
    justifyContent: 'center',
  } as ViewStyle,

  CouponInputText: {
    borderRadius: 4,
    backgroundColor: colors.palette.white,
    padding: 5,
    width: 80,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  ApplyText: {
    position: 'absolute',
    right: 17,
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  TabsContainer: {
    height: 43,
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  TabsShadowContainer: {
    backgroundColor: colors.palette.white,
    height: 43,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,

  HowItWorksContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  NoImageContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  NoImageText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    marginTop: 50
  } as TextStyle,

  Modal: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  ModalContainer: {
    backgroundColor: colors.palette.greyF2,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingVertical: 15,
    paddingBottom: Device.isAndroid ? Device.tabBarHeight + 20 : Device.tabBarHeight + 35
  } as ViewStyle,

  ModalCard: {
    height: 135,
    marginTop: 15,
    marginHorizontal: 16,
  },

  ModalCardInfo: {
    justifyContent: 'center',
    marginLeft: 23,
    marginTop: 28,
  },

  ModalImage: {
    height: "100%",
    width: "100%"
  },

  ModalNudgeButton: {
    position: "absolute",
    top: 80,
    left: "46.5%",
    backgroundColor: colors.palette.green22,
    height: 32,
    width: 120,
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginVertical: 16
  },

  ModalInviteButton: {
    position: "absolute",
    top: 70,
    left: "46.5%",
    backgroundColor: colors.palette.blue7B3,
    height: 32,
    width: 120,
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginVertical: 16
  },

  ModalCardHeading: {
    color: colors.palette.black00,
    fontSize: 18,
    fontFamily: fonts.medium
  },

  ModalCardSubText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey777,
    width: Device.screenWidth - 230,
  },

  ButtonText: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  },

  ModalIcon: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1
  } as ViewStyle,

  infoTextView: {
    marginTop: 16,
    width: 268
  } as ViewStyle,

  ModalLabel: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.greyB3,
    fontFamily: fonts.regular,
    textAlign: 'left'
  } as TextStyle,

  ModalValue: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.palette.greyFC,
    fontFamily: fonts.regular,
    textAlign: 'left'
  } as TextStyle,

  ModalInfoContainer: {
    marginTop: 38,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  ModalInfoInnerContainer: {
    marginTop: 50,
    marginBottom: 30,
    marginHorizontal: 24,
    minHeight: Device.verticalScale(100),
    justifyContent: 'space-between'
  } as ViewStyle,

  ModalHeading: {
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    fontSize: 18,
    lineHeight: 21,
    marginBottom: 12,
    textAlign: 'center'
  } as TextStyle,

  ModalFD: {
    flexDirection: 'row'
  },

  OkText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,

  ModalOkayButton: {
    marginTop: 24,
    height: 41,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  KYCInfo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20, },

  ModalKYCButton: {
    backgroundColor: colors.palette.green22,
    height: 40,
    width: 280,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 24
  },

  ModalKYCImage: {
    width: 160,
    height: 160
  },

  ModalKYCContainer: {
    height: 300
  },

  RowCentered: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  BlockedUserContainer: {
    flex: 1,
    backgroundColor: colors.palette.white
  },

  BlockedUserBlock: {
    backgroundColor: colors.palette.blue2SK,
    height: 150,
    margin: 10,
    borderRadius: 2,
    alignItems: 'center'
  },

  BlockedUserHeading: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginVertical: 20,
    letterSpacing: 2
  },

  BlockedUserSupportText: {
    fontSize: 14,
    fontFamily: fonts.medium,
  },

  BlockedUserEmailText: {
    fontSize: 14,
    color: colors.palette.blue6F3,
    textDecorationLine: 'underline',
    textDecorationColor: colors.palette.blue6F3,
    marginTop: 10
  }

})
