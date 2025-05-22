
import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Header: {
    backgroundColor: colors.palette.black00,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey16
  },
  container: {
    paddingTop: 8,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black00
  },
  yearContainer: {
    width: '100%'
  },
  gridContainer: {
    flex: 1,
    alignItems: 'center',
    width: '100%'
  },
  cardGrid: {
    width: 352 * WIDTH_SCALE,
    marginTop: 16,
    paddingBottom: 36,
    gap: 16,
    alignItems: 'flex-start'
  }
})
