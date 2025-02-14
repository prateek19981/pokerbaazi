import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const CONTAINER_MARGIN_TOP = Device.statusBarHeight
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - 30

export const styles = StyleSheet.create({
  ContentContainer: {
    width: MODAL_WIDTH,
    overflow: 'hidden',
    flex: 1,
    flexDirection: 'column'
  } as ViewStyle,

  ModalContainerStyle: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: CONTAINER_MARGIN_TOP,
    paddingBottom: 20
  } as ViewStyle,

  ModalStyle: {
    height: null
  } as ViewStyle,

  HeaderImageStyle: {
    height: 24,
    width: 97,
    marginLeft: 8,
    top: 4
  } as ImageStyle,

  NpcBadgeStyle: {
    height: 28,
    width: 60,
    marginLeft: 14,
    top: 10
  } as ImageStyle,

  TitleTextStyle: {
    color: colors.palette.yellow47F,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  NotificationContent: {
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center'
  } as ImageStyle,

  GenderImage: {
    width: 30,
    height: 30,
    position: 'absolute',
    right: 0
  } as ImageStyle,

  LeftImageWrapper: {
    backgroundColor: colors.palette.whiteO14,
    height: 56,
    width: 56,
    paddingVertical: 8,
    paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5
  } as ViewStyle,

  LeftImage: {
    width: 46,
    height: 40
  } as ImageStyle,

  ContentWrapper: {
    flex: 1,
    marginHorizontal: 12
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.yellow533,
    fontSize: 12,
    fontFamily: fonts.bold,
    lineHeight: 16
  } as TextStyle,

  Description: {
    color: colors.palette.greyEE1,
    fontSize: 12,
    fontFamily: fonts.semibold,
    lineHeight: 16
  } as TextStyle,

  RightIconWrapper: {
    height: 24,
    width: 24,
    padding: 2,
    borderRadius: 12,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.blueW8,
    marginLeft: 14
  } as ViewStyle,

  IconHitSlop: {
    top: 20, bottom: 20, left: 10, right: 10
  },

  RightIcon: {
    width: 20,
    height: 20
  } as ImageStyle
})
