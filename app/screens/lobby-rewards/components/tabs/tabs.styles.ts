import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../../utils/device'

const windowWidth = Device.screenWidth / 3

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.palette.greyF2,
    borderRadius: 0,
    paddingLeft: 5,
    paddingRight: 16,
    paddingTop: 9,
    paddingBottom: 14,
  } as ViewStyle,

  ButtonContainer: {
    // flex: 1,
    // marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,

  TextStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
    lineHeight: 19
  } as TextStyle,

  IndicatorStyle: {
    height: 2,
    width: 54,
    marginTop: 7,
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,
})
