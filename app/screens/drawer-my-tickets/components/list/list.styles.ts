import { StyleSheet, ViewStyle, Dimensions } from 'react-native'
import { Device } from '../../../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 14
  } as ViewStyle,

  List: {
    flexGrow: 1,
    paddingBottom: 15
  } as ViewStyle,

  EmptyListComponent: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth,
    position: 'absolute'
  } as ViewStyle,

  FooterLoader: {
    marginTop: 20,
    alignItems: 'center'
  } as ViewStyle,

  EmptyStateText: {
    width: 200,
    textAlign: 'center'
  } as ViewStyle
})
