
import { palette, fonts } from '@theme'
import { Device } from '@utils'
import { TextStyle, ViewStyle } from 'react-native'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  BottomSheetCont: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Modal1Container: {
    padding: 16,
    backgroundColor: palette.black0E1,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: Device.insetBottom + 30
  } as ViewStyle,

  PointsText: {
    fontSize: 16,
    color: palette.white,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  InfoText1: {
    fontSize: 12,
    color: palette.white,
    fontFamily: fonts.semibold,
    lineHeight: 17
  } as TextStyle,

  InfoText2: {
    fontSize: 12,
    color: palette.white,
    fontFamily: fonts.regular,
    marginTop: 10
  } as TextStyle,

  InfoText3: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: palette.grayBD,
    marginTop: 4
  } as TextStyle,

  InfoContainer: {
    backgroundColor: palette.black252,
    borderRadius: 16,
    padding: 16,
    marginTop: 16
  } as ViewStyle,

  MgTop0: {
    marginTop: 0
  } as ViewStyle
})
