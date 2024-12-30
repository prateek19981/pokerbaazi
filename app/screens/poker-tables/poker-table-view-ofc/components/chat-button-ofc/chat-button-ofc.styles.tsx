import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import { BOTTOM_POSITION, BUTTON_BORDER_RADIUS, BUTTON_SIZE, HORIZONTAL_POSITION } from '../utils'

const CHAT_BOTTOM_POSITION = BOTTOM_POSITION[0] * Device.tableScale
const CHAT_RIGHT_POSITION = HORIZONTAL_POSITION[0] * Device.tableScale

export const styles = StyleSheet.create({

  ButtonChat: {
    position: 'absolute',
    bottom: CHAT_BOTTOM_POSITION,
    right: CHAT_RIGHT_POSITION,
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
