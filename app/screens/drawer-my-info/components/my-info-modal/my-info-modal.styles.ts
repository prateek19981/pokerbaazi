import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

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
    width: 105,
    height: 105,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
    borderRadius: 105 / 2,
    overflow: 'hidden'
  } as ViewStyle,

  Footer: {
    backgroundColor: colors.palette.white,
    height: 115,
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

  Overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.grey8B,
    zIndex: 1,
    opacity: 0.85,
    borderRadius: 105 / 2
  } as ViewStyle,

  TickIcon: {
    position: 'absolute',
    zIndex: 2
  } as ImageStyle,

  AvatarImage: {
    width: 105,
    height: 105
  } as ImageStyle,

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,
})
