import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const AVATAR_BASE_RADIUS = 70

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  IconContentContainer: {
    marginTop: 22
  } as ViewStyle,

  IconContainer: {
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

  Footer: {
    backgroundColor: colors.palette.white,
    height: 86,
    alignItems: 'center'
  } as ViewStyle,

  ButtonContainer: {
    width: 192,
    height: 45,
    borderRadius: 8,
    marginTop: 19,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  ButtonRadius: {
    borderRadius: 5
  } as ViewStyle,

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

  AvatarImage: {
    width: AVATAR_BASE_RADIUS,
    height: AVATAR_BASE_RADIUS
  } as ImageStyle,

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,
})
