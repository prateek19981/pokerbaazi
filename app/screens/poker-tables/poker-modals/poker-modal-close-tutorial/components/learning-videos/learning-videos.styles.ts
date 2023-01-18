import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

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
    height: 52,
    width: 52,
  },
  VideoImage: {
    height: 200,
    marginBottom: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Title: {
    color: colors.palette.greyE2,
    fontSize: 15,
    fontFamily: fonts.bold,
  },
  Duration: {
    color: colors.palette.greyEAE,
    fontSize: 11,
    fontFamily: fonts.regular,
  }
})
