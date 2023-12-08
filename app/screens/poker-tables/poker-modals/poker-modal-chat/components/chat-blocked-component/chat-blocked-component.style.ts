import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ChatBlock: {
    height: 84,
    backgroundColor: colors.palette.black00,
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 24
  },

  BlockSignImage: {
    height: 24,
    width: 24,
    marginHorizontal: 14
  },

  ChatBlockContainer: {
    width: '80%'
  },

  BlockTitle: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
    marginBottom: 3
  },

  BlockDescription: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white,
  },
})
