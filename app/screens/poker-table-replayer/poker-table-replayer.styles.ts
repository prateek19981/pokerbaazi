import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'
import { Device as HandPlayerDevice } from '@baazi-games/pb-hand-replayer'

const PADDING_BOTTOM = 20
const HandPlayerPaddingBottom = Device.insetBottom > PADDING_BOTTOM ? Device.insetBottom : PADDING_BOTTOM

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.blue81B
  },
  CrossIcon: {
    color: colors.palette.white,
    position: 'absolute',
    right: 20,
    top: Device.insetTop + 20
  },
  HandPlayer: {
    paddingTop: Device.insetTop,
    paddingBottom: HandPlayerPaddingBottom
  },
  ActiveTableStyle: {
    bottom: HandPlayerDevice.controlerHeight + HandPlayerPaddingBottom + 5,
    left: -110,
    width: 140,
    height: 30 * HandPlayerDevice.tableScale,
    paddingLeft: 10
  },

  HandIdContainer: {
    position: 'absolute',
    left: 20,
    top: Device.insetTop + 20,
    alignItems: 'flex-start'
  },
  HandIdTitle: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.regular
  },
  HandIdText: {
    color: colors.palette.grey82,
    fontSize: 11,
    fontFamily: fonts.regular
  },
  Loading: {
    position: 'absolute',
    alignSelf: 'center'
  }
})

export const CrossIconSize = 30
