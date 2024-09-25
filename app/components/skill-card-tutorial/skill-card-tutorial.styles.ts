import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { HEADER_HEIGHT } from '../screen-header'

const CONTAINER_PADDING_TOP = HEADER_HEIGHT + 328

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    backgroundColor: colors.palette.blackT80,
    height: Device.screenHeight,
    top: 0,
    paddingTop: CONTAINER_PADDING_TOP,
    paddingHorizontal: 32
  } as ViewStyle,

  PointerLottie: {
    position: 'absolute',
    alignSelf: 'center',
    top: 180,
    left: '50%',
    width: 132,
    height: 100,
    transform: [
      { scale: 2 }
    ],
    zIndex: 999
  } as ViewStyle,

  RotationLottie: {
    position: 'absolute',
    alignSelf: 'center',
    top: 24,
    width: 200,
    height: 200,
    zIndex: 999
  } as ViewStyle,

  FooterContainer: {
    position: 'absolute',
    flexDirection: 'row',
    top: CONTAINER_PADDING_TOP - 42,
    left: 0,
    right: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TapFlipContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
    width: 200,
    borderRadius: 100,
    backgroundColor: isDark ? colors.palette.white03 : colors.palette.blackT30
  } as ViewStyle,

  CloseButton: {
    marginLeft: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
    width: 36,
    borderRadius: 100,
    backgroundColor: isDark ? colors.palette.white03 : colors.palette.blackT30
  } as ViewStyle,

  TapFlipText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.white
  } as TextStyle
})
