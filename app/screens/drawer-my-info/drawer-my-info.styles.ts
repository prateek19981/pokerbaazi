import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: Record<string, Record<string, string>>, isDark: boolean): {
  VerifyKyc: ViewStyle
  TopMargin: TextStyle
  BankDetailUpdateComment: TextStyle
  RowCenter: ViewStyle
  ChangeBankButton: ViewStyle
  FieldActionContainer: ViewStyle
  CancelButton: ViewStyle
  Label: TextStyle
  OtpText: TextStyle
  HeadingText: TextStyle
  InputLabel: TextStyle
  Container: ViewStyle
  CompleteNowContainer: ViewStyle
  ContactText: TextStyle
  GreenText: TextStyle
  AlertContainer: ViewStyle
  NoHorizontalPadding: ViewStyle
  GenderButton: ViewStyle
  OtpPartition: ViewStyle
  ScreenHeader: ViewStyle
  FlexGrowContainer: ViewStyle
  PokerNoteText: TextStyle
  ErrorText: TextStyle
  GenderButtonContainer: ViewStyle
  PersonalInfoContainers: ViewStyle
  GenderIcon: ImageStyle
  HorizontalLine: ViewStyle
  ButtonText: TextStyle
  AccountSecurityText: TextStyle
  CancelButtonText: TextStyle
  Note: ViewStyle
  ContentContainer: ViewStyle
  LabelEditText: TextStyle
  AccountSecurityView: ViewStyle
  Row: ViewStyle
  AvatarImage: ImageStyle
  Link: ViewStyle
  FieldLabelContainer: ViewStyle
  EditButtonContainer: ViewStyle
  ContainerSubmitButton: ViewStyle
  TickStyle: ImageStyle
  Form: ViewStyle
  AvatarWrapper: ViewStyle
  ContainerButton: ViewStyle
  NoteText: TextStyle
  InputText: TextStyle
  Loader: ViewStyle
  FormMargin: ViewStyle
  AlertText: TextStyle
  HeaderRightComponentContainer: ViewStyle
  LeftContainerLarge: ViewStyle
  AddCashButtonFree: ViewStyle
  GetOtpText: TextStyle
  TimerContainer: ViewStyle
  AvatarIcon: ViewStyle
  CompleteNow: ViewStyle
  VerifyText: TextStyle
  VerifiedKycStyle: ViewStyle
  OTPTextContainer: ViewStyle
  BankBlock: ViewStyle
  GreyText: TextStyle
  TimerText: TextStyle
  ResendOtpText: TextStyle
  FormPadding: ViewStyle
  InfoText: TextStyle
  AddressSpace: ViewStyle
  InputContainer: { margin: number }
  KnockOffText: TextStyle
  AlertImage: ImageStyle
  OTPContainer: ViewStyle
  HeaderContainer: ViewStyle
  AddressBlock: ViewStyle
  GenderText: ViewStyle
  HowToPlayContainer: ViewStyle
} => StyleSheet.create({
  AccountSecurityView: {
    marginHorizontal: 20,
    marginTop: 20,
    alignItems: 'flex-end'
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  LeftContainerLarge: {
    width: 300
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row'
  } as ViewStyle,

  FlexGrowContainer: {
    flexGrow: 1
  } as ViewStyle,

  ContentContainer: {
    flex: 1
  } as ViewStyle,

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Form: {
    flex: 1,
    marginTop: 7,
    marginHorizontal: 20,
    paddingHorizontal: 17,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  GenderButtonContainer: {
    flexDirection: 'row',
    marginTop: 4,
    justifyContent: 'space-between'
  } as ViewStyle,

  GenderButton: {
    borderRadius: 6,
    height: 30,
    width: Device.horizontalScale(92)
  } as ViewStyle,

  Link: {
    marginBottom: 12
  } as ViewStyle,

  GenderText: {
    fontSize: 14,
    lineHeight: 14,
    fontFamily: fonts.regular,
    marginLeft: 4
  } as ViewStyle,

  AvatarWrapper: {
    flexDirection: 'row',
    height: 60,
    marginTop: 9,
    alignItems: 'center'
  } as ViewStyle,

  AvatarIcon: {
    position: 'absolute',
    bottom: 0,
    right: 15
  } as ViewStyle,

  ContactText: {
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 15,
    color: colors.palette.redD5,
    fontFamily: fonts.medium
  } as TextStyle,

  HowToPlayContainer: {
    marginTop: 16
  } as ViewStyle,

  VerifiedKycStyle: {
    justifyContent: 'center',
    height: 140
  } as ViewStyle,

  Row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TickStyle: {
    height: 20,
    width: 20,
    marginRight: 10
  } as ImageStyle,

  PokerNoteText: {
    color: colors.palette.grey9E,
    fontFamily: fonts.regular,
    fontSize: 12
  } as TextStyle,

  KnockOffText: {
    fontSize: 12
  } as TextStyle,

  FormPadding: {
    paddingBottom: 23
  } as ViewStyle,

  FormMargin: {
    marginBottom: 5
  } as ViewStyle,

  NoteText: {
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 15,
    color: colors.palette.grey9E,
    fontFamily: fonts.regular,
    marginHorizontal: Device.horizontalScale(50),
    marginTop: 16
  } as TextStyle,

  AddressSpace: {
    marginTop: 10,
    marginBottom: 5
  } as ViewStyle,

  PersonalInfoContainers: {
    flex: 1,
    height: 41,
    marginVertical: 12,
    flexDirection: 'column',
    borderBottomWidth: 1,
    borderColor: colors.palette.greyBF
  } as ViewStyle,

  FieldLabelContainer: {
    flex: 1,
    flexDirection: 'row'
  } as ViewStyle,

  EditButtonContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  LabelEditText: {
    marginLeft: 4,
    textAlign: 'left',
    fontSize: 10,
    lineHeight: 15,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    fontFamily: fonts.regular
  } as TextStyle,

  FieldActionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  VerifyText: {
    fontSize: 12,
    textAlign: 'right',
    lineHeight: 17,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67
  } as TextStyle,

  GreyText: {
    color: colors.palette.greyC9
  } as TextStyle,

  GreenText: {
    color: colors.palette.green22
  } as TextStyle,

  GetOtpText: {
    fontSize: 12,
    textAlign: 'right',
    lineHeight: 17,
    color: colors.palette.blue67,
    marginTop: 6
  } as TextStyle,

  HeadingText: {
    marginTop: 14,
    marginLeft: 20,
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black131,
    fontFamily: fonts.regular,
    marginBottom: 7
  } as TextStyle,

  TopMargin: {
    marginTop: 21
  } as TextStyle,

  AccountSecurityText: {
    textAlign: 'right',
    lineHeight: 20,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginLeft: 5,
    marginRight: 2,
    color: isDark ? colors.palette.whiteEA : colors.palette.blackA64
  } as TextStyle,

  AvatarImage: {
    width: 56,
    height: 56,
    marginRight: 20
  } as ImageStyle,

  Label: {
    textAlign: 'left',
    fontSize: 10,
    lineHeight: 15,
    color: isDark ? colors.palette.whiteA0 : colors.palette.black161,
    fontFamily: fonts.regular
  } as TextStyle,

  InputLabel: {
    textAlign: 'left',
    fontSize: 15,
    lineHeight: 16,
    color: colors.palette.black161,
    fontFamily: fonts.regular
  } as TextStyle,

  InfoText: {
    textAlign: 'left',
    fontSize: 14,
    lineHeight: 20,
    paddingRight: 5,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    flex: 1
  } as TextStyle,

  InputText: {
    fontSize: 14,
    lineHeight: 16,
    paddingRight: 5,
    textAlign: 'left',
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    flex: 1
  } as TextStyle,

  InputContainer: { margin: 0 },

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject
  } as ViewStyle,

  VerifyKyc: {
    flex: 1,
    height: 231,
    justifyContent: 'center'
  } as ViewStyle,

  ScreenHeader: {
    zIndex: 2
  } as ViewStyle,

  Note: {
    justifyContent: 'center'
  } as ViewStyle,

  CompleteNow: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as ViewStyle,

  CompleteNowContainer: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0
  } as ViewStyle,

  AddressBlock: {
    flex: 1,
    paddingBottom: 20,
    paddingHorizontal: 17
  } as ViewStyle,

  OTPTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  TimerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  OtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey8B,
    textAlign: 'center'
  } as TextStyle,

  OtpPartition: {
    height: 0.7,
    backgroundColor: colors.palette.whiteEA,
    marginTop: 21,
    marginBottom: 15
  } as ViewStyle,

  TimerText: {
    color: colors.palette.redC2,
    fontFamily: fonts.regular,
    fontSize: 12,
    width: 70
  } as TextStyle,

  ResendOtpText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.blue04
  } as TextStyle,

  ContainerSubmitButton: {
    paddingVertical: 20,
    paddingHorizontal: 100
  } as ViewStyle,

  ContainerButton: {
    height: 32,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: isDark ? colors.palette.blue04 : colors.palette.white,
    borderColor: colors.palette.white,
    borderWidth: 1,
    paddingVertical: 1
  } as ViewStyle,

  BankBlock: {
    paddingHorizontal: 17
  } as ViewStyle,

  NoHorizontalPadding: {
    paddingHorizontal: 0
  } as ViewStyle,
  BankDetailUpdateComment: {
    fontSize: 10,
    textAlign: 'left',
    lineHeight: 15,
    color: colors.palette.redD5,
    fontFamily: fonts.medium
  } as TextStyle,

  ChangeBankButton: {
    paddingTop: 9,
    paddingBottom: 17
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.blue04,
    fontSize: 12,
    lineHeight: 19
  } as TextStyle,

  OTPContainer: {
    marginTop: 20
  } as ViewStyle,

  HorizontalLine: {
    height: 1,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.greyBEB,
    marginBottom: 8
  } as ViewStyle,

  ErrorText: {
    color: colors.palette.redAE,
    fontSize: 10,
    fontFamily: fonts.regular,
    textAlign: 'left',
    marginTop: -10
  } as TextStyle,

  CancelButton: {
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.white,
    borderWidth: 1
  } as ViewStyle,

  CancelButtonText: {
    color: colors.palette.grey646
  } as TextStyle,

  AlertContainer: {
    flexDirection: 'row',
    width: '100%',
    marginTop: -10,
    alignItems: 'center'
  } as ViewStyle,

  AlertImage: {
    width: 12,
    height: 12,
    marginRight: 5,
    tintColor: colors.palette.redF27
  } as ImageStyle,

  AlertText: {
    fontSize: 10,
    color: colors.palette.redF27,
    fontFamily: fonts.medium,
    textAlign: 'left'
  } as TextStyle,

  GenderIcon: {
    width: 18,
    height: 18
  } as ImageStyle
})
