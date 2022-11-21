import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../screens/poker-tables/poker-table-view-new/poker-table-view-new.config'

export const styles = StyleSheet.create({
  Modal: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    backgroundColor: colors.palette.transparent,
    zIndex: Z_INDEX_MODALS.COMMON_MODAL
  } as ViewStyle,

  ModalBackground: {
    width: Device.screenWidth,
    height: Device.screenHeight,
  },

  ImagesContainer: {
    paddingHorizontal: 10,
    width: Device.screenWidth,
    top: 30,
    alignItems: 'center'
  },

  ImageBackground: {
    width: '100%',
    height: '100%',
    alignItems: "center"
  },

  CongratulationBoxImage: {
    width: '100%',
    marginTop: Device.screenHeight / 10,
    height: Device.screenHeight / 2.7,
  },

  FiveLacChipsContainer: {
    width: '100%',
    marginTop: 10,
  },

  FiveLacChipsImage: {
    width: '100%',
    marginTop: 60 * Device.tableScale,
    height: Device.screenHeight / 7.5,
    marginBottom: 20
  },

  ArrowForward: {
    width: 20,
    height: 20,
  },

  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10
  },

  CloseButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 3,
    borderColor: colors.palette.grey228,
    padding: 10,
  },

  CloseImage: {
    width: '100%',
    height: '100%'
  }
})
