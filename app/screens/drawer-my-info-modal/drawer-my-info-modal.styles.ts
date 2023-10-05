import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const AVATAR_BASE_RADIUS = 80

const AVATAR_BG_ADJUSTMENT = 50

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    alignItems: 'center',
  } as ViewStyle,

  BlurView: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: colors.palette.black50
  } as ViewStyle,

  BlurViewAndroid: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: colors.palette.blackT85
  } as ViewStyle,

  SelectedAvatarBG: {
    width: Device.screenWidth,
    height: Device.screenHeight + AVATAR_BG_ADJUSTMENT,
    top: -AVATAR_BG_ADJUSTMENT,
    position: 'absolute',
  } as ImageStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.blackT30
  } as ViewStyle,

  IconContainer: {
    paddingVertical: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center'
  } as ViewStyle,

  Icon: {
    width: AVATAR_BASE_RADIUS,
    height: AVATAR_BASE_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
    borderRadius: AVATAR_BASE_RADIUS / 2,
    overflow: 'hidden'
  } as ViewStyle,

  AvatarContainer: {
    marginLeft: 12,
    marginRight: 12,
    marginVertical: 12,
  } as ViewStyle,

  AvatarImage: {
    width: AVATAR_BASE_RADIUS,
    height: AVATAR_BASE_RADIUS
  } as ImageStyle,

  Overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.black35,
    borderColor: isDark ? colors.palette.green04 : colors.palette.green22,
    borderWidth: 6,
    zIndex: 1,
    opacity: 1,
    borderRadius: AVATAR_BASE_RADIUS / 2,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  OverlayView: {
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.green22,
    zIndex: 1,
    opacity: 1,
    borderBottomLeftRadius: AVATAR_BASE_RADIUS / 2,
    borderBottomRightRadius: AVATAR_BASE_RADIUS / 2,
    position: 'absolute',
    height: 20,
    width: AVATAR_BASE_RADIUS,
    left: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  TickIcon: {
    position: 'absolute',
    zIndex: 2,
    color: colors.palette.white,
  } as ImageStyle,

  Footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: Device.screenWidth,
    paddingBottom: Device.insetBottom || 14,
    alignItems: 'center',
  } as ViewStyle,

  ButtonContainer: {
    width: 200,
    height: 50,
    borderRadius: 12,
    marginTop: 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.blue04,
  } as ViewStyle,

  DisabledButtonContainer: {
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.grey989,
    opacity: 0.6,
  } as ViewStyle,

  ButtonText: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  DisabledButtonText: {
    color: colors.palette.gray5e
  } as TextStyle,

  SelectedAvatar: {
    width: 150,
    height: 150,
    marginTop: 20,
    marginBottom: 20,
  } as ImageStyle,

  CarouselStyle: {
    width: Device.screenWidth,
    flex: 1,
  } as ViewStyle,

  ListContainer: {
    paddingBottom: (Device.insetBottom || 14) + 50
  } as ViewStyle

})
