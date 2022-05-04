import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'column',
    display: 'none',
    alignContent: 'center',
    justifyContent: "center",
    alignItems: 'center',
    zIndex: Z_INDEX_MODALS.JOIN_WAITING_LIST,
    height: Device.tableHeight,
    width: Device.tableWidth,
    position: 'absolute',
    marginTop: Device.tableShift
  } as ViewStyle,

  FindingLottie: {
    height: 100,
    width: 100,
    marginBottom: 40
  },
})
