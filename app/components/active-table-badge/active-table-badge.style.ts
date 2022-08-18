import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  OpenTable: {
    position: 'absolute',
    flexDirection: 'row',
    height: 32 * Device.tableScale,
    borderRadius: 20 * Device.tableScale,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.black1F,
    shadowColor: isDark ? colors.palette.green04 : colors.palette.black004D,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4.5,
    zIndex: 10,
    bottom: 25 + Device.insetBottom / 2,
    borderColor: isDark ? colors.palette.green2A : colors.palette.black1F,
    borderWidth: 1,
  } as ViewStyle,

  OpenTableText: {
    color: colors.palette.whiteFF,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 16,
    marginRight: 6,
  } as TextStyle,

  UserTurnNotification: {
    position: 'absolute',
    width: 16 * Device.tableScale,
    height: 16 * Device.tableScale,
    top: -5 * Device.tableScale,
    right: 0,
    backgroundColor: colors.palette.redCC0,
    borderRadius: 8 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Exclamation: {
    color: colors.palette.whiteFF,
    fontSize: 13 * Device.tableScale,
    fontFamily: fonts.regular,
    padding: 1,
    includeFontPadding: false,
  } as TextStyle,

  MR11: {
    marginRight: 11,
  },
})
