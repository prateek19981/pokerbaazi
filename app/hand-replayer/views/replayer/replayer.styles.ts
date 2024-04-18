import { StyleSheet } from 'react-native'
import { colors } from '../../theme'
import { Device } from '../../utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue81B,
  },
  TableContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  TableBackground: {
    width: Device.tableWidth,
    height: Device.tableHeight,
  },

  // controls
  ControlsContainer: {
    width: '100%',
    maxWidth: Device.controlerWidth,
    height: Device.controlerHeight,
    position: 'relative'
  },
  TopContainer: {
    height: 40 * Device.tableScale,
    marginHorizontal: 14 * Device.tableScale,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: 20 * Device.tableScale,
    borderRadius: 6 * Device.tableScale,
    backgroundColor: colors.palette.black46,
  },
  BottomContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  BottomContainerFlatList: {
    width: '100%',
    justifyContent: 'center'
  },
  IconPlayPlaceholder: {
    height: 63 * Device.tableScale,
    width: 63 * Device.tableScale,
  },
  IconPlayContainer: {
    height: 63 * Device.tableScale,
    width: 63 * Device.tableScale,
    padding: 7 * Device.tableScale,
    backgroundColor: colors.palette.white14,
    borderRadius: 32 * Device.tableScale,
    position: 'absolute',
    alignSelf: 'center',
    top: -12 * Device.tableScale,
  },
  IconBack: {
    height: 16 * Device.tableScale,
    width: 14 * Device.tableScale,
  },
  IconNext: {
    height: 16 * Device.tableScale,
    width: 15 * Device.tableScale,
  },
  Icon: {
    height: 16 * Device.tableScale,
    width: 20 * Device.tableScale,
  },
  IconDisabled: {
    opacity: 0.5,
  },
  IconPlay: {
    height: 16 * Device.tableScale,
    width: 10 * Device.tableScale,
    marginLeft: 5 * Device.tableScale,
  },
  IconPause: {
    height: 16 * Device.tableScale,
    width: 14 * Device.tableScale,
  },
  IconPlayButton: {
    height: 50 * Device.tableScale,
    width: 50 * Device.tableScale,
    borderRadius: 25 * Device.tableScale,
    backgroundColor: colors.palette.blueF7,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  FlopContainer: {
    paddingVertical: 8 * Device.tableScale,
    paddingHorizontal: 12 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    marginTop: 2 * Device.tableScale,
    borderRadius: 6 * Device.tableScale,
    backgroundColor: colors.palette.blue842,
  },
  FlopContainerSelected: {
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blueF7,
    marginTop: 0,
  },
  FlopText: {
    fontWeight: '500',
    fontSize: 14 * Device.tableScale,
    color: colors.palette.white,
  },
})
