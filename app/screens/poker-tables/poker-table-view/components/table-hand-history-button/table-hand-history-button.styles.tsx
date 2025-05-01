import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import {
  TABS_BUTTON_BG_COLOR,
  TABS_BUTTON_BORDER_COLOR,
  TABS_BUTTON_BORDER_WIDTH,
  TABS_BUTTON_ICON_SIZE
} from '../../../poker-tables.constants'

export const styles = StyleSheet.create({

  ButtonHand: {
    position: 'absolute',
    bottom: 0,
    left: (6 * Device.tableScale) - Device.tableShiftHorizontal,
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

  HandHistoryIcon: {
    height: TABS_BUTTON_ICON_SIZE,
    width: TABS_BUTTON_ICON_SIZE
  } as ImageStyle
})
