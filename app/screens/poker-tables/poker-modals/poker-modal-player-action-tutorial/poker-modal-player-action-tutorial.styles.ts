import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { actionBottomPlacement } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const CONTAINER_PADDING_H = 10 * Device.tableScale
const LOTTIE_PADDDING = 20 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    display: 'none',
    width: Device.screenWidth,
    position: 'relative',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: CONTAINER_PADDING_H,
    paddingTop: 20,
  },

  CommonButtonDisabled: {
    flex: 1,
    marginHorizontal: 5 * Device.tableScale,
  },

  CommonButtonActive: {
    flex: 1,
    marginHorizontal: 5 * Device.tableScale,
    borderWidth: 2,
    borderColor: colors.palette.yellow365,
    padding: 2.5,
  },

  ButtonFold: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.redAE3,
  } as ViewStyle,

  FoldDisabled: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.red608,
  },

  CommonButton: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.green4E,
  } as ViewStyle,

  ButtonDisabled: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.greenE27,
  },

  ButtonRaise: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.orange15,
  } as ViewStyle,

  ButtonRaiseDisabled: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.orangeC0B,
  },

  ButtonRaiseCommon: {
    backgroundColor: colors.palette.green4E,
  },

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center',
  },

  TableButtonTitleDisabled: {
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    color: colors.palette.white171,
  },

  LottieContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 20,
    paddingLeft: 2 * LOTTIE_PADDDING,
  },

  TransparentContainer: {
    position: 'absolute',
    top: 18,
    left: 0,
    width: Device.screenWidth / 3.1,
    height: 55,
    zIndex: 40,
  },

  Transparent: {
    width: '100%',
    height: '100%',
    marginLeft: 2 * Device.tableScale,
    backgroundColor: colors.palette.transparent,
  },

  pulseLottie: {
    top: Device.isAndroid ? 8 : 9.5,
    width: Device.isAndroid ? 60 : 30,
    height: Device.isAndroid ? 60 : 30,
    paddingLeft: Device.isAndroid ? LOTTIE_PADDDING / 0.8 : LOTTIE_PADDDING / 1.1,
    marginBottom: LOTTIE_PADDDING,
  },

  pointerLottie: {
    position: 'absolute',
    top: 0,
    width: 135,
    height: 135,
    transform: [{ rotate: '-15deg' }],
  },
})
