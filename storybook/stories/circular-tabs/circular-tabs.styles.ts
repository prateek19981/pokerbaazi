import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    height: '100%',
    width: Device.screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Text: {
    fontSize: 60,
    color: colors.palette.white
  } as TextStyle,

  TabsContainer: {
    flexDirection: 'row',
    marginVertical: 10
  } as ViewStyle,

  ButtonTabs: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 2,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 3,
    paddingVertical: 10,
  } as ViewStyle,

  ButtonTitle: {
    fontSize: 15,
    color: colors.palette.white
  } as TextStyle,

  Button: {
    width: '50%',
    marginHorizontal: 4,
    marginVertical: 2,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 3,
    paddingVertical: 10,
    alignSelf: 'center'
  } as ViewStyle

})
