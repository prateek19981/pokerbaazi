import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const AVATAR_BASE_RADIUS = 62

const seatAvatarRadius = AVATAR_BASE_RADIUS * Device.tableScale
export const scaleAvatar = 50 * Device.tableScale / seatAvatarRadius
const containerHeight = 32 * Device.tableScale
const containerWidth = 64 * Device.tableScale
const seatImageHeight = 26 * Device.tableScale
const seatImageWidth = 26 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: Device.tableHeight / 2 - seatAvatarRadius / 2,
    left: Device.tableWidth / 2 - seatAvatarRadius / 2,
  } as ViewStyle,

  TouchableContainer: {
    height: seatAvatarRadius + containerHeight,
    width: containerWidth,
    zIndex: Z_INDEX_BLOCKS.PLAYER_OVERLAY,
  } as ViewStyle,

  BadgeLabelContainer: {
    position: 'absolute',
    top: -containerHeight / 2 + 2 * Device.tableScale,
    alignSelf: 'flex-start',
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE_LABELS,
  } as ViewStyle,

  ImageContainer: {
    height: seatAvatarRadius,
    width: seatAvatarRadius,
    zIndex: Z_INDEX_BLOCKS.PLAYER,
  } as ViewStyle,

  BadgeContainer: {
    top: Device.tableHeight / 2 + seatAvatarRadius / 2 - 7 * Device.tableScale,
    backgroundColor: colors.palette.black1,
    height: containerHeight,
    width: containerWidth,
    borderRadius: 4 * Device.tableScale,
    borderWidth: 0.5 * Device.tableScale,
    borderColor: colors.palette.grey70,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_BLOCKS.PLAYER_INFO_BADGE
  } as ViewStyle,

  BadgeBlackOutContainer: {
    top: 0,
    height: containerHeight - 3 * Device.tableScale,
    width: containerWidth - 3 * Device.tableScale,
    borderWidth: 0,
  } as ViewStyle,

  AvatarContainer: {
    backgroundColor: colors.palette.black1A,
    borderRadius: seatAvatarRadius / 2,
    height: seatAvatarRadius,
    width: seatAvatarRadius,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FireRimImage: {
    position: 'absolute',
    opacity: 0,
    height: seatAvatarRadius + 10,
    width: seatAvatarRadius + 10,
    top: -5,
    left: -4
  } as ViewStyle,

  AvatarInner: {
    backgroundColor: colors.palette.black1A,
    borderRadius: (52 / 2) * Device.tableScale,
    height: 52 * Device.tableScale,
    width: 52 * Device.tableScale,
    opacity: 1,
  } as ImageStyle,

  BadgeInner: {
    backgroundColor: colors.palette.black1A,
    borderRadius: (52 / 2) * Device.tableScale,
    height: 52 * Device.tableScale,
    width: 52 * Device.tableScale,
    opacity: 1,
  } as ViewStyle,

  SeatStatusIcon: {
    height: seatImageHeight,
    width: seatImageWidth
  } as ImageStyle,

  UserStatusIcon: {
    height: 52 * Device.tableScale,
    width: 52 * Device.tableScale
  } as ImageStyle,

  Caption: {
    fontFamily: fonts.regular,
    fontSize: 7,
    color: colors.palette.white,
  } as TextStyle,

  SunFlare: {
    position: 'absolute',
    width: '100%',
    height: '100%'
  } as ViewStyle,

  SeatStatusContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  SeatStatus: {
    position: 'absolute',
    top: Device.tableHeight / 2 - seatImageHeight / 2,
    left: Device.tableWidth / 2 - seatImageWidth / 2,
    borderRadius: 35 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.PLAYER_SEAT_STATUS
  } as ViewStyle,

  StatusContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 4
  } as ViewStyle,

  Status: {
    zIndex: 1.2,
    position: 'absolute',
    top: Device.tableHeight / 2 - (-10 * Device.tableScale),
    left: Device.tableWidth / 2 - ((35 / 2) * Device.tableScale),
  } as ViewStyle,

  Blackout: {
    position: 'absolute',
    zIndex: 4,
    backgroundColor: colors.palette.black50,
  } as ViewStyle,

  EmptyText: {
    fontSize: 9,
    textAlign: 'center',
    color: colors.palette.whiteFF
  } as TextStyle,

  NoteIndicatorText: {
    fontSize: 8,
    fontWeight: 'bold'
  } as TextStyle,

  NoteIndicatorBlock: {
    display: 'none',
    opacity: 0,
    backgroundColor: colors.palette.lighterGrey,
    position: 'absolute',
    bottom: containerHeight / 2 - 5 * Device.tableScale,
    left: -5.5 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    height: 10 * Device.tableScale,
    width: 10 * Device.tableScale,
    borderRadius: 2.5 * Device.tableScale,
    zIndex: 5
  } as ViewStyle,

  BadgeTitle: {
    marginHorizontal: 3 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    textAlign: 'center',
    lineHeight: 12 * Device.tableScale,
    height: containerHeight / 2,
    width: 60 * Device.tableScale,
    includeFontPadding: false,
    paddingVertical: 0,
  } as TextStyle,

  BadgeMoney: {
    color: colors.palette.yellow0B,
    fontFamily: fonts.regular,
    fontSize: 12 * Device.tableScale,
    textAlign: 'center',
    lineHeight: 13 * Device.tableScale,
    height: containerHeight / 2,
    includeFontPadding: false,
    width: 60 * Device.tableScale,
    paddingVertical: 0,
  } as TextStyle,

  Divider: {
    height: 2 * Device.tableScale,
    width: '80%',
  } as ViewStyle,

  BadgeBlack: {
    fontFamily: fonts.regular,
    backgroundColor: colors.palette.black75,
    width: containerWidth,
    zIndex: 3.1,
  } as ViewStyle,

  LastTurnBadge: {
    fontFamily: fonts.regular,
    backgroundColor: colors.palette.red45,
    borderRadius: 2 * Device.tableScale,
    paddingHorizontal: 0,
    zIndex: 3.2,
    width: null,
  } as ViewStyle,

  BadgeBlackText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 7 * Device.tableScale,
    paddingHorizontal: 0,
    paddingVertical: 1,
    includeFontPadding: false,
    textAlign: 'center',
    lineHeight: 8 * Device.tableScale,
  } as TextStyle,

  LastTurnBadgeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
    paddingVertical: 0,
    includeFontPadding: false,
    lineHeight: 12 * Device.tableScale,
  } as TextStyle,

  BadgeBlackTextBig: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12 * Device.tableScale,
    paddingHorizontal: 0,
    paddingVertical: 0,
    includeFontPadding: false,
    textAlign: 'center',
    lineHeight: 14 * Device.tableScale,
  } as TextStyle,

  Allin: { backgroundColor: colors.palette.redA8 } as ViewStyle,
  Raise: { backgroundColor: colors.palette.orangeD3 } as ViewStyle,
  Fold: { backgroundColor: colors.palette.green36 } as ViewStyle,
  Call: { backgroundColor: colors.palette.green4C } as ViewStyle,
  Check: { backgroundColor: colors.palette.green4C } as ViewStyle,
  Straddle: { backgroundColor: colors.palette.blueC9 } as ViewStyle,
  SB: { backgroundColor: colors.palette.blueC9 } as ViewStyle,
  BB: { backgroundColor: colors.palette.blueC9 } as ViewStyle,

  AllinText: { color: colors.palette.white } as ViewStyle,
  RaiseText: { color: colors.palette.white } as ViewStyle,
  FoldText: { color: colors.palette.black21 } as ViewStyle,
  CallText: { color: colors.palette.white } as ViewStyle,
  CheckText: { color: colors.palette.white } as ViewStyle,
  StraddleText: { color: colors.palette.white } as ViewStyle,
  SBText: { color: colors.palette.white } as ViewStyle,
  BBText: { color: colors.palette.white } as ViewStyle

})
