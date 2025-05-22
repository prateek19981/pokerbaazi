
import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  yearList: {
    padding: 12
  },
  yearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.palette.black00,
    borderRadius: 8,
    marginRight: 14,
    borderWidth: 1,
    borderColor: colors.palette.grey646,
    justifyContent: 'center',
    alignItems: 'center'
  },
  selectedYearButton: {
    borderColor: colors.palette.white
  },
  yearText: {
    color: colors.palette.grey646,
    fontSize: 14,
    lineHeight: 24
  },
  selectedYearText: {
    color: colors.palette.white
  }
})
