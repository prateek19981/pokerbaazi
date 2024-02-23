import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../../../screens/poker-tables/poker-table-view-ofc/poker-table-view-ofc.config'
import { StyleSheet, TextStyle } from 'react-native'

export const DETAILS_OPACITY = 0.9

const BOTTOM = Device.screenHeight / 1.82

export const styles = StyleSheet.create({

  TableName: {
    position: 'absolute',
    bottom: BOTTOM,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.DETAILS,
    color: colors.palette.greenABF,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    opacity: DETAILS_OPACITY,
  } as TextStyle,

})
