import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    height: 30,
    width: 30
  } as ViewStyle,
  HeaderStyle: { backgroundColor: colors.palette.black00, height: Device.statusBarHeight } as ViewStyle,
  Loader: { backgroundColor: colors.palette.blue01F, flex: 1, alignItems: 'center', justifyContent: 'center' } as ViewStyle,
  FlatList: {
    flex: 1,
    backgroundColor: colors.palette.black0F
  } as ViewStyle,

  TranslateButtonContainer: {
    position: 'absolute',
    bottom: 100,
    right: 0,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    backgroundColor: colors.palette.blackT85,
    marginHorizontal: 16,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: colors.palette.grey08
  } as ViewStyle,

  TranslateText: {
    color: colors.palette.white,
    fontSize: 14,
    marginRight: 8
  } as TextStyle,

  SectionContainerStyle: {
    marginBottom: 12
  } as ViewStyle
})
