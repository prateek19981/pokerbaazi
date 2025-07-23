import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import {
  TABS_BUTTON_BG_COLOR,
  TABS_BUTTON_BORDER_COLOR,
  TABS_BUTTON_BORDER_WIDTH,
  TABS_BUTTON_ICON_SIZE,
  TABS_BUTTON_POSITION,
  TABS_BUTTON_SIZE
} from '../poker-tables.constants'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black1A
  } as ViewStyle,

  TableTopMenuButtonMenu: {
    height: TABS_BUTTON_SIZE,
    width: TABS_BUTTON_SIZE,
    borderRadius: TABS_BUTTON_SIZE / 2,
    borderWidth: TABS_BUTTON_BORDER_WIDTH,
    borderColor: TABS_BUTTON_BORDER_COLOR,
    backgroundColor: TABS_BUTTON_BG_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: TABS_BUTTON_POSITION,
    left: 6 * Device.tableScale,
    zIndex: 1
  },

  TableTopMenuButtonStat: {
    height: TABS_BUTTON_SIZE,
    width: TABS_BUTTON_SIZE,
    borderRadius: TABS_BUTTON_SIZE / 2,
    borderWidth: TABS_BUTTON_BORDER_WIDTH,
    borderColor: TABS_BUTTON_BORDER_COLOR,
    backgroundColor: TABS_BUTTON_BG_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.tableTabsTop + 2,
    right: 6 * Device.tableScale,
    zIndex: 1
  },

  StatsMenuIcon: {
    width: TABS_BUTTON_ICON_SIZE,
    height: TABS_BUTTON_ICON_SIZE
  } as ImageStyle,

  RedDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    borderWidth: 2.5,
    borderColor: colors.palette.black00,
    backgroundColor: colors.palette.redD5,
    position: 'absolute',
    right: 0,
    top: 0
  } as ViewStyle

})
