import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  TableTopMenuButtonMenu: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue3E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 10 * Device.tableScale + Device.insetTop,
    left: 10 * Device.tableScale,
    zIndex: 100,
  },

  TableTopMenuButtonStat: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue3E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 10 * Device.tableScale + Device.insetTop,
    right: 10 * Device.tableScale,
    zIndex: 100,
  },

  TableTabs: {
    position: 'absolute',
    top: -9 * Device.tableScale + Device.insetTop,
    left: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.transparent,
    width: 260 * Device.tableScale,
    height: 72 * Device.tableScale,
    marginLeft: -1 / 2 * 260 * Device.tableScale,
    zIndex: 100,
    margin: 0,
    padding: 0,
  },

  TableTabsButton: {
    width: 104 * Device.tableScale,
    height: 72 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: -13,
  },

  TableTabsButtonImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  TableTabsButtonTitle: {
    lineHeight: 76 * Device.tableScale,
    color: colors.palette.whiteFF,
    fontSize: 12 * Device.tableScale,
    paddingLeft: 6,
  },

  TableTabsButtonJoinTitle: {
    lineHeight: 10 * Device.tableScale,
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    paddingLeft: 6,
  },

  TableTabsButtonJoinIcon: {
    color: colors.palette.whiteFF,
    lineHeight: 14 * Device.tableScale,
    fontSize: 14 * Device.tableScale,
    paddingLeft: 6,
  },

})
