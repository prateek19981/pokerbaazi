import { StyleSheet, ViewStyle, StatusBar } from 'react-native'
import { colors, fonts } from '@theme'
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

  ImagesContainer: {
    paddingHorizontal: 10,
    width: Device.screenWidth,
    top: Device.screenHeight / 7,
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

  CongratulationsImage: {
    width: '100%',
    height: Device.screenWidth / 4,
    alignSelf: 'center'
  },

  ChipsBagImage: {
    width: '100%',
    height: Device.screenHeight / 4.8,
  },

  FiveLacChipsImage: {
    width: '100%',
    marginTop: 10,
    height: Device.screenHeight / 6
  },

  TickImage: {
    width: 20,
    height: 20,
    marginLeft: 5
  },

  AutoCreditedTextContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white25,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'center'
  },

  PracticeChipsText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  ChipsCreditedText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white06,
    textAlign: 'center',
    marginTop: 10
  }
})
