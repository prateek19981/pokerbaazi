import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  SdkInitateFailedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
  } as TextStyle,

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green4E,
    borderRadius: 5,
  } as ViewStyle,

  AddAmountContainer: {
    height: 50,
    backgroundColor: colors.palette.white,
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  NetBankingContainer: {
    backgroundColor: colors.palette.white,
    paddingTop: 12,
    paddingLeft: 20,
    paddingRight: 15,
    paddingBottom: 10
  } as ViewStyle,

  BanksWraper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomColor: colors.palette.greyEB,
    borderBottomWidth: 1,
    paddingRight: 5,
  } as ViewStyle,

  BankImageConatiner: {
    alignItems: 'center',
    minWidth: 36,
    height: 67
  } as ViewStyle,

  MoreBankWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    alignItems: 'center'
  } as ViewStyle,

  MoreOptionContainer: {
    backgroundColor: colors.palette.white,
    paddingRight: 15,
    paddingLeft: 16,
    marginBottom: 15,
  } as ViewStyle,

  MoreOptionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.palette.greyEB,
    height: 50
  } as ViewStyle,

  PayMethod: {
    // marginTop: 12,
    marginHorizontal: 15,
    marginBottom: 35
  } as ViewStyle,

  MethodRowWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24
  } as ViewStyle,

  MethodImageWrapper: {
    // flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  CardLogo: {
    height: 20,
    width: 60,
  } as ImageStyle,

  OptionWrapper: {
    minWidth: 52,
  } as ViewStyle,

  UpiLogo: {
    height: 10,
    width: 38
  } as ViewStyle,

  MoreOptionText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.grey67
  } as ViewStyle,

  MoreBankText: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
    color: colors.palette.blue67
  } as TextStyle,

  BankNameText: {
    marginVertical: 7,
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.grey8F,
    position: 'absolute',
    bottom: 0,
    textAlign: 'center',
    width: Device.screenWidth / 4,
  } as TextStyle,

  BankLogo: {
    height: 36,
    width: 36
  } as ImageStyle,

  AddAmountText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.black153
  } as TextStyle,

  AddAmountValue: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.palette.black153
  } as TextStyle,

  SectionTitleText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey67,
    marginLeft: 15,
    marginVertical: 13
  } as TextStyle,

  SaveCardSectionContainer: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  AddNewCardContainer: {
    paddingLeft: 16,
    paddingRight: 15,
    paddingVertical: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  AddNewCardWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  AddCradIconConatiner: {
    height: 18,
    width: 26,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15
  } as ViewStyle,

  AddCardMethodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  CardSvgContainer: {
  } as ViewStyle,

  AddCardType: {
    height: 12,
    width: 37,
    marginRight: 10
  } as ImageStyle,

  LeftMargin: {
    marginLeft: 14,
  } as ViewStyle,

  AddNewCardTittleText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.blue67
  } as TextStyle,

  AddNewCardDescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey8C,
    marginVertical: 5
  } as TextStyle,

  ContentContainer: {
    // flexGrow: 1,
  },

  Form: {
    flex: 1,
    marginTop: '1%',
  } as ViewStyle,

  KeyboardView: {
    flex: 1,
  },

  AddedCardContainer: {
    backgroundColor: colors.palette.white,
    paddingVertical: 16,
    marginLeft: 14,
    marginRight: 18,
    borderBottomColor: colors.palette.greyEB,
    borderBottomWidth: 1
  } as ViewStyle,

  AddedCardCVVContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end'
  } as ViewStyle,

  AddedCardInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  CardNumberCntainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  CardImageContainer: {
    minWidth: 40,
    alignItems: 'center',
    marginRight: 14
  } as ViewStyle,

  MasterCardImage: {
    height: 18,
    width: 30,
    resizeMode: 'contain'
  } as ImageStyle,

  RadioButton: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: colors.palette.greyBB,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CardNumberText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.black153,
    lineHeight: 20,
  } as TextStyle,

  CVVText: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black153,
    height: 35,
    width: Device.horizontalScale(65)
  } as TextStyle,

  CVVTextContainer: {
    height: 35,
    width: Device.horizontalScale(65),
    borderWidth: 1,
    borderColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0
  } as ViewStyle,

  PayButton: {
    height: 35,
    marginLeft: 14,
    backgroundColor: colors.palette.green22,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.horizontalScale(194),
    borderRadius: 2
  } as ViewStyle,

  PayButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20,
  } as TextStyle,

  PaytmLogo: {
    height: 15,
    width: 50
  } as ImageStyle,

  RecommendedContainer: {
    backgroundColor: colors.palette.white,
    paddingRight: 15,
    paddingLeft: 16,
  } as ViewStyle,

  QuickPayButton: {
    height: 30,
    marginLeft: 14,
    backgroundColor: colors.palette.green22,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.horizontalScale(60),
    borderRadius: 4
  } as ViewStyle,

  QuickPayButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    lineHeight: 20,
  } as TextStyle,

  BottomSpace: {
    height: 40
  } as ViewStyle
})
