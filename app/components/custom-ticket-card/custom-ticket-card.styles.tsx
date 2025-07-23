import {  fonts, colors } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    borderRadius: 16,
    zIndex: 1
  } as ViewStyle,

  StackContainer: {
    height: 12,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  FirstStack: {
    height: 30,
    width: '90%',
    alignSelf: 'center',
    position: 'absolute',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.grey200,
    borderWidth: 0.5,
    borderRadius: 16,
    zIndex: 2,
    top: 6
  } as ViewStyle,

  SecondStack: {
    width: '80%',
    zIndex: 1,
    top: 0
  } as ViewStyle,

  TicketContainer: {
    width: '100%',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.grey200,
    borderWidth: 0.5,
    borderRadius: 16,
    padding: 16,
    gap: 16,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowColor: Device.isIOS ? colors.palette.black00 : colors.palette.greyD3D1,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8
  } as ViewStyle,

  TicketHeader: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    gap: 8,
    overflow: 'hidden'
  } as ViewStyle,

  TicketHeaderView: {
    borderRadius: 4,
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  NonRefundableTicketHeaderView: {
    backgroundColor: colors.palette.redFAF3
  } as ViewStyle,

  UsedView: {
    backgroundColor: colors.palette.greenF1F
  } as ViewStyle,

  TicketHeaderText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    color: colors.palette.blue04
  } as TextStyle,

  TicketCount: {
    backgroundColor: colors.palette.yellowFEF
  } as ViewStyle,

  TicketNumber: {
    color: colors.palette.yellow635
  } as TextStyle,

  NonRefundable: {
    color: colors.palette.orangeBD
  } as TextStyle,

  Register: {
    color: colors.palette.green376
  } as TextStyle,

  TicketBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  TicketBodyLeft: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center'
  } as ViewStyle,

  TicketIcon: {
    width: 36,
    height: 36
  } as ImageStyle,

  TicketBodyTextWrap: {
    justifyContent: 'space-between',
    gap: 4
  } as ViewStyle,

  TicketBodyTitle: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black00
  } as TextStyle,

  TicketBodySubtitle: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D
  } as TextStyle,

  TicketBodyNextIcon: {
    width: 20,
    height: 16
  } as ImageStyle,

  TicketFooterContainer: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 13,
    borderColor: colors.palette.grayF6,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  TicketFooterContent: {
    justifyContent: 'space-between',
    gap: 4,
    width: '28%'
  } as ViewStyle,

  TicketFooterContentWrap: {
    flexDirection: 'row',
    gap: 4
  } as ViewStyle,

  TicketFooterContentIcon: {
    width: 16,
    height: 18
  } as ImageStyle,

  TicketFooterContentTitle: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black00
  } as TextStyle,

  TicketFooterContentSubtitle: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D
  } as TextStyle,

  TicketExpiry: {
    color: colors.palette.redC1
  } as TextStyle,

  LateRegColor: {
    color: colors.palette.green0F
  } as TextStyle,

  ExpiryInDayColor: {
    color: colors.palette.black00
  } as TextStyle,

  EndedText: {
    color: colors.palette.redAE3
  } as TextStyle
})
