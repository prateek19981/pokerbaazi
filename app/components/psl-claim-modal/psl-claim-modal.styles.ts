import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const TICKET_IMAGE_HEIGHT = 102
const TICKET_IMAGE_RATIO = 195 / 102

const PILLAR_IMAGE_HEIGHT = 128
const PILLAR_IMAGE_RATIO = 160 / 128

const TOP_OFFSET = TICKET_IMAGE_HEIGHT * 0.4

export const styles = StyleSheet.create({
  ToastContainer: {
    height: 580,
    justifyContent: 'flex-end'
  } as ViewStyle,

  ItemContainer: {
    width: Device.screenWidth,
    paddingTop: TOP_OFFSET
  } as ViewStyle,

  TicketImage: {
    position: 'absolute',
    alignSelf: 'center',
    top: 0,
    height: TICKET_IMAGE_HEIGHT,
    aspectRatio: TICKET_IMAGE_RATIO,
    zIndex: 4,
  } as ImageStyle,

  BgImageStyle: {
    alignItems: 'center',
    width: Device.screenWidth,
    bottom: -2,
    paddingTop: TICKET_IMAGE_HEIGHT - TOP_OFFSET,
    paddingHorizontal: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
    paddingBottom: Device.insetBottom + 16
  } as ImageStyle,

  PillarImage: {
    height: PILLAR_IMAGE_HEIGHT,
    aspectRatio: PILLAR_IMAGE_RATIO,
  } as ImageStyle,

  SeasonImage: {
    height: 36,
    aspectRatio: 7.78,
    marginBottom: 16
  } as ImageStyle,

  PSLTextImage: {
    height: 30,
    aspectRatio: 10.2,
    marginBottom: 16
  } as ImageStyle,

  DialogView: {
    borderRadius: 16,
    padding: 16,
    zIndex: 4,
    width: '100%',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black00,
    textAlign: 'center'
  } as TextStyle,

  Desc: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey5B5,
    marginTop: 4,
    textAlign: 'center'
  } as TextStyle,

  DisclaimerView: {
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 10
  } as ViewStyle,

  DisclaimerText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 14,
    color: colors.palette.blue04,
    textAlign: 'center'
  } as TextStyle,

  Button: {
    height: 48,
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.white
  } as TextStyle
})
