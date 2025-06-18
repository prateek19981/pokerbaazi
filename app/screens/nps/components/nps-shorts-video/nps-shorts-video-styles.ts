import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    paddingBottom: 16,
    backgroundColor: colors.palette.black141
  } as ViewStyle,

  contentContainer: {
    marginLeft: 16,
    paddingRight: 32
  },

  ListContentContainer: {
    paddingLeft: 16,
    paddingRight: 16
  },

  MediaContainer: {
    paddingTop: 16
  },

  ItemSeparator: {
    width: 12
  },

  MediaContainerWithoutBackground: {
    backgroundColor: colors.palette.white008,
    width: Device.screenWidth,
    marginBottom: 24,
    height: 'auto',
    paddingBottom: 16
  }
})
