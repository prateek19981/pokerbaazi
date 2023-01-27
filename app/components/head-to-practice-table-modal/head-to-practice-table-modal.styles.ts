import { StyleSheet, ViewStyle, StatusBar } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../screens/poker-tables/poker-table-view-new/poker-table-view-new.config'

export const styles = StyleSheet.create({
  Modal: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    backgroundColor: colors.palette.black,
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
  } as ViewStyle,

  ModalBackground: {
    marginTop: StatusBar.currentHeight,
    width: Device.screenWidth,
    height: Device.screenHeight
  },

  ButtonContainer: {
    paddingHorizontal: 10,
    width: Device.screenWidth,
    top: Device.screenHeight / 6,
  },

  ImageBackground: {
    width: '100%',
    height: '100%',
    alignItems: "center"
  },

  TableBackground: {
    position: 'absolute',
    width: '100%',
    height: '85%',
    top: 40 * Device.tableScale
  },

  PracticePokerImage: {
    width: '90%',
    height: Device.screenHeight / 2,
    top: Device.screenHeight / 5.5,
  }

})
