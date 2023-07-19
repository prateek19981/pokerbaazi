import { colors } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    height: 44,
    width: 44,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
  },
  PlayIconContainer: {
    backgroundColor: colors.palette.blueFD5,
    borderColor: colors.palette.white,
    paddingLeft: 3,
  }
})
