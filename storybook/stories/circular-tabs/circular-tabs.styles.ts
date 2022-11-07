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
    margin: 5,
  } as ViewStyle,

  Button: {
    width: '50%',
    marginVertical: 10,
    alignSelf: 'center'
  } as ViewStyle

})
