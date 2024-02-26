import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  DescriptionContainer: {
    marginTop: 12
  } as ViewStyle,

  DescriptionStyle: {
    color: colors.palette.grayBE,
    fontSize: 12,
    lineHeight: 18,
    paddingHorizontal: 16,
  } as TextStyle,
  ReadMoreStyle: {
    color: colors.palette.white,
  },
  Container: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,
  ListContentContainer: {
    paddingBottom: Device.windowHeight * 0.1,
  } as ViewStyle,
  HeaderContainerStyle: {
    backgroundColor: colors.palette.black00,
  } as ViewStyle,
  VideoList: {
    width: '100%',
    flex: 1,
  } as ViewStyle,
  ItemContainer: {
    alignItems: 'center',
  } as ViewStyle,
})
