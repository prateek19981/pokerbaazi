import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  QuickJoinContainer: {
    width: '100%',
    alignItems: 'flex-end',
    position: 'absolute',
    bottom: 25 + Device.insetBottom / 2,
    zIndex: 99,
    right: 0,
  } as ViewStyle,

  QuickJoinImage: {
    width: 16,
    height: 16,
  },

  QuickJoinButton: {
    flexDirection: 'row',
    marginTop: 12,
    width: 120,
    height: 36,
    borderBottomLeftRadius: 100,
    borderTopLeftRadius: 100,
    borderColor: colors.palette.green2A,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.green04,
    shadowColor: colors.palette.green04,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4.5,
    zIndex: 10,
  } as ViewStyle,

  QuickJoinText: {
    color: colors.palette.white,
    marginHorizontal: 6,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
  } as TextStyle

})
