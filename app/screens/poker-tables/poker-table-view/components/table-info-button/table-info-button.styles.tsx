import { StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { TABS_BUTTON_BG_COLOR, TABS_BUTTON_BORDER_COLOR, TABS_BUTTON_BORDER_WIDTH } from '../../../poker-tables.constants'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const styles = StyleSheet.create({
  TableInfoButton: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: ((Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) || 0) + 60,
    left: 6 * Device.tableScale,
    height: 44,
    width: 44,
    borderRadius: 22,
    borderWidth: TABS_BUTTON_BORDER_WIDTH,
    borderColor: TABS_BUTTON_BORDER_COLOR,
    backgroundColor: TABS_BUTTON_BG_COLOR,
    zIndex: Z_INDEX_BLOCKS.TOP_UP
  } as ViewStyle,

  InfoIcon: {

  }

})
