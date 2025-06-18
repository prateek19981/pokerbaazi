import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ContainerWrapper: {
    paddingHorizontal: 16,
    backgroundColor: colors.palette.black00,
    marginBottom: 24
  },
  AllTimeHeading: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.palette.greyF2,
    marginBottom: 4
  },
  SubText: {
    fontSize: 12,
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    marginBottom: 16
  },
  TabRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20
  },

  TabButton: {
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.transparent
  },

  ActiveTabButton: {
    backgroundColor: colors.palette.blue06,
    borderColor: colors.palette.blue06
  },

  TabText: {
    fontSize: 14,
    color: colors.palette.grey646,
    fontFamily: fonts.regular
  },

  ActiveTabText: {
    color: colors.palette.white,
    fontFamily: fonts.medium
  },
  SeasonImage: {
    width: '100%',
    height: 395 * WIDTH_SCALE,
    borderRadius: 12
  }
})
