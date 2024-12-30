import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import { BOTTOM_POSITION, BUTTON_BORDER_RADIUS, BUTTON_SIZE, HORIZONTAL_POSITION } from '../utils'

const INFO_LEFT_POSITION = HORIZONTAL_POSITION[1] * Device.tableScale
const INFO_BOTTOM_POSITION = BOTTOM_POSITION[1] * Device.tableScale

export const styles = StyleSheet.create({

  InfoIcon: {
    position: 'absolute',
    bottom: INFO_BOTTOM_POSITION,
    left: INFO_LEFT_POSITION,
    height: BUTTON_SIZE,
    width: BUTTON_SIZE,
    borderRadius: BUTTON_BORDER_RADIUS,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black50,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: -2
  } as ViewStyle

})
