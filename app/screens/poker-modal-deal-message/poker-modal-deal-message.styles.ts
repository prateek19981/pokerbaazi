import { Dimensions, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  SwipeModalContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    top: Device.tableTabsTop + 45 * Device.tableScale,
  },

  Container: {
    width: (Dimensions.get('window').width - 20),
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: colors.palette.blue3B,
    borderRadius: 8,
    borderBottomWidth: 3,
    borderColor: colors.palette.black00,
    paddingVertical: 15,
    justifyContent: 'space-between',
  } as ViewStyle,

  MessageIcon: {
    height: Device.horizontalScale(50),
    width: Device.horizontalScale(50),
    marginLeft: 15
  } as ViewStyle,

  CrossTouchable: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: Device.horizontalScale(15),
    paddingLeft: Device.horizontalScale(5)
  } as ViewStyle,

  Message: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    paddingLeft: Device.horizontalScale(5),
    width: Device.horizontalScale(220)
  } as TextStyle,

  CrossIcon: {
    backgroundColor: colors.palette.redCCC,
    height: 30,
    width: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15
  }
})
