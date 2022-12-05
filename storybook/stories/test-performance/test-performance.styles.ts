import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    // justifyContent: 'center',
    backgroundColor: colors.palette.white,
  },

  TestButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  TestButton: {
    alignItems: 'center',
    width: 80 * Device.tableScale,
    height: 17 * Device.tableScale,
    paddingVertical: 0,
    marginHorizontal: 6 * Device.tableScale,
    marginVertical: 2 * Device.tableScale,
    zIndex: 1000,
  },

  TestButtonSmall: {
    alignItems: 'center',
    width: 20,
  },

  TestButtonTitle: {
    fontSize: 12 * Device.tableScale,
    lineHeight: 13 * Device.tableScale,
    textAlign: 'center',
  },

  ElementsCountText: {
    width: 30 * Device.tableScale,
    fontSize: 12 * Device.tableScale,
    fontWeight: 'bold',
    lineHeight: 20 * Device.tableScale,
    textAlign: 'center',
  },

  PointsContainer: {
    width: '100%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.greyEE,
  },

  Point: {
    overflow: 'hidden',
    zIndex: 0,
    position: 'absolute',
    width: 16 * Device.tableScale,
    height: 16 * Device.tableScale,
    borderRadius: 16 * Device.tableScale,
    marginLeft: -8 * Device.tableScale + Device.tableWidth / 2,
    marginTop: -8 * Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.red,
    alignItems: 'center',
  },

  LoggerView: {
    width: '100%',
    paddingHorizontal: 16 * Device.tableScale,
    // backgroundColor: 'red',
  },

  LoggerViewText: {
    color: colors.palette.black,
  },

})
