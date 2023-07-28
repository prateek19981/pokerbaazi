import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const BORDER_RADIUS = 16

export const styles = StyleSheet.create({

  GestureHandlerStyle: {
    position: 'absolute'
  } as ViewStyle,

  VideoContainer: {
    position: 'absolute',
    overflow: 'hidden',
    bottom: 90,
    right: 10 * Device.tableScale,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.black00,
    justifyContent: 'flex-start',
    elevation: 6,
    zIndex: 11,
  } as ViewStyle,

  ButtonsContainer: {
    overflow: 'hidden',
    backgroundColor: colors.palette.black75,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonHitSlop: {
    top: 16,
    bottom: 16,
    left: 16,
    right: 16
  },

  CloseStyle: {
    width: 18,
    height: 18,
  } as ViewStyle,

  ExpandStyle: {
    width: 18,
    height: 18,
  } as ViewStyle,

  VideoStyle: {
    position: 'absolute',
    backgroundColor: colors.palette.black00,
    borderRadius: BORDER_RADIUS,
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    overflow: 'hidden',
    paddingBottom: 10,
  },

})
