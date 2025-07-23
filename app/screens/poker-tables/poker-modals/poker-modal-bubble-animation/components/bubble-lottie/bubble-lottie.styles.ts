import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  MainContainer: {
    position: 'absolute',
    height: Device.tableHeight,
    width: Device.tableWidth,
    zIndex: Z_INDEX_MODALS.BUBBLE_LOTTIE
  } as ViewStyle,

  Lottie: {
    height: '100%',
    width: '100%'
  } as ViewStyle
})