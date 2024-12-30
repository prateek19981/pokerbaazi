import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { BOTTOM_POSITION, BUTTON_BORDER_RADIUS, BUTTON_SIZE, HORIZONTAL_POSITION } from '../utils'

const HH_BOTTOM_POSITION = BOTTOM_POSITION[0] * Device.tableScale
const HH_LEFT_POSITION = HORIZONTAL_POSITION[0] * Device.tableScale

export const styles = StyleSheet.create({

  ButtonHand: {
    position: 'absolute',
    bottom: HH_BOTTOM_POSITION,
    left: HH_LEFT_POSITION,
    height: BUTTON_SIZE,
    width: BUTTON_SIZE,
    borderRadius: BUTTON_BORDER_RADIUS,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black50,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 11
  } as ViewStyle

})
