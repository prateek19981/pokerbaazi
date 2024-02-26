import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Line: {
    backgroundColor: colors.palette.blue1D2,
    height: 2,
    width: Device.windowWidth - 32,
    alignSelf: 'center',
    marginVertical: 12,
    opacity: 0.5
  },
  ListContainer: { marginVertical: 5, },
  ListContentContainer: { paddingLeft: 16, paddingRight: 6 },
})
