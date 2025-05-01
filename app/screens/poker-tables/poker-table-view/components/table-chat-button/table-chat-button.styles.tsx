import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import {
  TABS_BUTTON_BG_COLOR,
  TABS_BUTTON_BORDER_COLOR,
  TABS_BUTTON_BORDER_WIDTH,
  TABS_BUTTON_ICON_SIZE
} from '../../../poker-tables.constants'

export const styles = StyleSheet.create({
  ButtonChat: {
    position: 'absolute',
    bottom: 0,
    right: 6 * Device.tableScale - Device.tableShiftHorizontal,
    height: 44,
    width: 44,
    borderRadius: 44,
    borderWidth: TABS_BUTTON_BORDER_WIDTH,
    borderColor: TABS_BUTTON_BORDER_COLOR,
    backgroundColor: TABS_BUTTON_BG_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 11
  } as ViewStyle,

  ChatIcon: {
    width: TABS_BUTTON_ICON_SIZE,
    height: TABS_BUTTON_ICON_SIZE
  } as ImageStyle
})
