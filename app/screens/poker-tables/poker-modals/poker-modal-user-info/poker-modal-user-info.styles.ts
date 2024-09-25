import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../constants'

export const STATS_CONTAINER_HEIGHT = 226

export const styles = StyleSheet.create({
  ModalStyle: {
    zIndex: Z_INDEX_MODALS.USER_INFO
  } as ViewStyle,

  Container: {
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  ContainerHidden: {
    display: 'none'
  } as ViewStyle
})
