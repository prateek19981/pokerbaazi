import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  LeftContainerLarge: {
    width: 300
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  Filter: {
    paddingVertical: 15,
  } as ViewStyle,

  Container: {
    marginBottom: 32
  } as ViewStyle,

  IframeContainer: {
    backgroundColor: colors.palette.black00,
    height: Device.horizontalScale(211)
  } as ViewStyle,

  DescriptionContainer: {
    marginTop: 10,
    marginLeft: 15,
    width: 289,
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1,
  } as ViewStyle,

  AbsoluteLoader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1
  } as ViewStyle,

})
