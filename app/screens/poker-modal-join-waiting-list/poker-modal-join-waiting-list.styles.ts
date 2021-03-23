import { colors } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'flex-start',
    // justifyContent: 'left',
    alignItems: 'center',
    position: 'relative',
    display: 'none',
    bottom: Device.insetBottom + Device.verticalScale(6),
    marginHorizontal: 5,
    zIndex: 5,
    alignSelf: 'flex-start',
  } as ViewStyle,

  // ButtonContainer: {
  //   position: 'relative',
  //   display: 'none',
  //   bottom: Device.verticalScale(0),
  //   marginBottom: Device.insetBottom,
  //   zIndex: 5,
  //   alignItems: 'center',
  // },

  Button: {
    width: 115,
    maxWidth: 130,
    height: 36,
    marginLeft: 10,
  } as ViewStyle,

  WaitingListText: {
    color: colors.palette.white,
    // marginTop: 2,
    // height: 35,
    textAlign: 'left',
    fontSize: 12,
    lineHeight: 14,
    marginHorizontal: 5,
  } as TextStyle
})
