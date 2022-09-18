import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const AVATAR_BASE_RADIUS = 70

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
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

  AvatarImage: {
    width: AVATAR_BASE_RADIUS,
    height: AVATAR_BASE_RADIUS
  } as ImageStyle,

  Overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.black75,
    borderColor: colors.palette.blue04,
    borderWidth: 8,
    zIndex: 1,
    opacity: 1,
    borderRadius: AVATAR_BASE_RADIUS / 2
  } as ViewStyle,

  TickIcon: {
    position: 'absolute',
    zIndex: 2,
    color: colors.palette.white,
  } as ImageStyle,

  Footer: {
    height: 86,
    alignItems: 'center'
  } as ViewStyle,

  ButtonContainer: {
    width: 192,
    height: 45,
    borderRadius: 5,
    marginTop: 19,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  DisabledButtonContainer: {
    backgroundColor: colors.palette.greyDB,
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  DisabledButtonText: {
    color: colors.palette.gray5e
  } as TextStyle,

})
