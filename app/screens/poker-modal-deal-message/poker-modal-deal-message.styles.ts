import { Dimensions, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    display: 'none',
    flexDirection: 'row',
    top: Device.tableTabsTop + 45 * Device.tableScale,
    left: Device.horizontalScale(20),
    right: Device.horizontalScale(20),
    backgroundColor: colors.palette.blue3B,
    borderRadius: 8,
    borderBottomWidth: 3,
    borderColor: colors.palette.black00,
    paddingVertical: 15,
  } as ViewStyle,

  MessageIcon: {
    height: Device.horizontalScale(50),
    width: Device.horizontalScale(50),
    marginLeft: 15
  } as ViewStyle,

  Message: {
    flex: 1,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    paddingHorizontal: 10
  } as TextStyle,

  CrossTouchable: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: Device.horizontalScale(15),
    paddingLeft: Device.horizontalScale(5)
  } as ViewStyle,

  CrossIcon: {
    backgroundColor: colors.palette.redCCC,
    height: Device.horizontalScale(30),
    width: Device.horizontalScale(30),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15
  }
})
