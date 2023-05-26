import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  SectionParentContainer: {
    paddingBottom: 80,
  } as ViewStyle,

  ScrollToTopButton: {
    bottom: 140
  } as ViewStyle,

  ChatContainerStyle: { bottom: 125 + Device.insetBottom / 2 }

})
