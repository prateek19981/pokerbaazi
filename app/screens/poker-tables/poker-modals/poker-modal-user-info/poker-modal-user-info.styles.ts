import { StyleSheet, ViewStyle } from 'react-native'
import { POPUP_WIDTH } from '../constants'
import { Device } from '@utils'
import { colors } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const STATS_CONTAINER_HEIGHT = 226

export const styles = StyleSheet.create({
  ModalStyle: {
    zIndex: Z_INDEX_MODALS.USER_INFO
  } as ViewStyle,

  Container: {
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    backgroundColor: colors.modalBackgroundColor
  } as ViewStyle,

  ContainerHidden: {
    display: 'none'
  } as ViewStyle
})
