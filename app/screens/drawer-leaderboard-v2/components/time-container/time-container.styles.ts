import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TimeContainer: {
    borderRadius: 12,
    backgroundColor: colors.palette.grey85,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  DarkTimeContainer: {
    borderRadius: 12,
    backgroundColor: colors.palette.white75,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    paddingHorizontal: 6,
    marginLeft: 16,
    marginTop: 2,
  },
  TimeText: {
    fontSize: 10 * Device.tableScale,
    color: colors.palette.blue04,
  },
  TimeTextScaled: {
    fontSize: 8 * Device.tableScale,
    color: colors.palette.blue04,
  }
})
