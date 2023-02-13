import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../screens/poker-tables/poker-table-view-new/poker-table-view-new.config'

export const styles = StyleSheet.create({
  Modal: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    backgroundColor: colors.palette.black55,
    zIndex: Z_INDEX_MODALS.COMMON_MODAL
  } as ViewStyle,

  ModalBackground: {
    width: Device.screenWidth,
    height: Device.screenHeight
  },

  ImagesContainer: {
    paddingHorizontal: 10,
    width: Device.screenWidth,
    top: 40 * Device.tableScale,
  },

  ImageBackground: {
    width: '100%',
    height: '100%',
    alignItems: "center",
  },

  TableBackground: {
    position: 'absolute',
    width: '100%',
    height: '84%',
    top: 60 * Device.tableScale,
  },

  NarratorImage: {
    width: '100%',
    height: Device.screenWidth / 2.4,
    alignSelf: 'center'
  },

  LearnPokerImage: {
    width: '100%',
    marginTop: Device.screenHeight / 9,
    height: Device.screenHeight / 8
  },

  LightBulbImage: {
    width: 35,
    height: 35,
    marginLeft: 5,
    marginVertical: 2
  },

  NumberOfPlayersContainer: {
    flexDirection: 'row',
    flexWrap: "wrap",
    backgroundColor: colors.palette.black25,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 10,
    paddingRight: 30,
    paddingVertical: 5,
    alignSelf: 'center',
    marginTop: 75 * Device.tableScale
  },

  NumberOfPlayersText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 5
  },

  ProText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
  },

  ButtonContainer: {
    position: 'absolute',
    top: Device.screenHeight / 1.55,
    width: '100%',
    alignSelf: 'center'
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

  CloseImageContainer: {
    position: 'absolute',
    top: 50 * Device.tableScale,
    right: 20,
    width: 20,
    height: 20,
    zIndex: 10
  },

  CloseImage: {
    width: '100%',
    height: '100%'
  },

  LearnInHindi: {
    position: 'absolute',
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    top: Device.screenHeight / 1.70,
  },

  HindiText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    marginRight: 8,
    // marginLeft to removed when extra padding in lottie is removed
    marginLeft: -18,
  },

  Switch: {
    marginRight: 25
  },

  ArrowLottie: {
    width: 80,
    height: 80,
  },
})
