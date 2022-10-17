import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.TABLE_LOGS,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: Device.screenHeight / 1.5,
    width: Device.screenWidth - 30,
    opacity: 0.8,
  } as ViewStyle,

  LogsContainer: {
    paddingHorizontal: 10,
  },

  Logs: {
    color: colors.palette.white
  },

  MarginCommon: {
    marginBottom: 20
  },

  HeaderContainerStyle: {
    backgroundColor: colors.palette.black19,
    color: colors.palette.black18
  },

  ButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  },

  Button: {
    backgroundColor: colors.palette.black19,
    paddingVertical: 6,
    paddingHorizontal: 20,
    alignSelf: 'center',
  },

  ButtonText: {
    color: colors.palette.white,
    textAlign: 'center'
  }
})
