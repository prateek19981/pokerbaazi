import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const IMAGE_SIZE = 36

export const styles = StyleSheet.create({

  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Container: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.whiteO1,
    borderWidth: 1,
    paddingTop: 24,
    paddingBottom: 48,
    paddingHorizontal: 16
  } as ViewStyle,

  ModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 20,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyE9E
  } as ViewStyle,

  CoinImage: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE
  } as ImageStyle,

  ModalHeaderText: {
    fontSize: 16,
    lineHeight: 24,
    marginLeft: 8,
    fontFamily: fonts.semibold
  } as TextStyle,

  RefundSection: {
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    padding: 16
  } as ViewStyle,

  InnerSections: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  AddTicketsText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  HorizontalLine: {
    paddingVertical: 16
  } as ViewStyle,

  TicketCounterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  } as ViewStyle,

  TicketBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.white,
    padding: 8
  } as ViewStyle,

  TicketCounts: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.blue04,
    alignSelf: 'center'
  } as TextStyle,

  DisabledTicketBtn: {
    backgroundColor: colors.palette.blueF4,
    borderColor: colors.palette.greyB8B
  } as ViewStyle,

  SectionTexts: {
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 8,
    fontFamily: fonts.regular
  } as TextStyle,

  VerticalLine: {
    height: 1,
    marginVertical: 16,
    backgroundColor: colors.palette.grey200
  } as ViewStyle,

  TotalAmountText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  Amount: {
    color: colors.palette.green0F,
    fontSize: 14,
    fontFamily: fonts.bold
  } as TextStyle,

  InfoSection: {
    flexDirection: 'row',
    marginVertical: 20,
    gap: 6
  } as ViewStyle,

  InfoText: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.regular,
    width: '88%'
  } as TextStyle,

  RefundBottomSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  } as ViewStyle,

  BottomBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    width: Device.screenWidth / 2.6,
    paddingVertical: 12
  } as ViewStyle,

  CancelButtonTextStyle: {
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  ConfirmButtonTextStyle: {
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  DisableButtonTestStyle: {
    color: colors.palette.greyB8B
  } as TextStyle

})