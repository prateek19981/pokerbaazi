import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  VideoContainer: {
    width: '100%',
  },
  PlayButton: {
    height: 32,
    width: 32,
  },
  VideoImage: {
    height: 200,
    marginBottom: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Title: {
    color: colors.palette.greyE2,
    fontSize: 13,
    fontFamily: fonts.regular,
  },
  Duration: {
    color: colors.palette.greyEAE,
    fontSize: 11,
    fontFamily: fonts.regular,
  }
})
