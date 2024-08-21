import { StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const TABS_BUTTON_SIZE = 44 * Device.tableScale
export const TABS_BUTTON_POSITION = Device.tableTabsTop + 2
export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  TableTopMenuButtonMenu: {
    height: TABS_BUTTON_SIZE,
    width: TABS_BUTTON_SIZE,
    borderRadius: TABS_BUTTON_SIZE / 2,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: TABS_BUTTON_POSITION,
    left: 6 * Device.tableScale,
    zIndex: 1,
  },

  TableTopMenuButtonStat: {
    height: TABS_BUTTON_SIZE,
    width: TABS_BUTTON_SIZE,
    borderRadius: TABS_BUTTON_SIZE / 2,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.tableTabsTop + 2,
    right: 6 * Device.tableScale,
    zIndex: 1,
  },

})
