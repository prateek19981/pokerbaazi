import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 16
  },

  DescriptionTitle: {
    fontFamily: fonts.semibold,
    color: colors.palette.black80,
    fontSize: 14,
    lineHeight: 17,
    marginBottom: 16
  },

  RedAsterisk: {
    color: colors.palette.red,
    fonts: fonts.semibold,
    fontSize: 16,
  },

  BugDescriptionInput: {
    height: 159,
    borderColor: colors.palette.white,
    alignItems: 'flex-start',
    backgroundColor: colors.palette.greyE9E,
    // Padding Style is not working. Added Individual paddings here
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    borderRadius: 8,
  },
  CharacterCountContainer: {
    flexDirection: 'row',
    marginTop: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  MinCount: {
    color: colors.palette.greyBA1,
    fontSize: 10,
    lineHeight: 15
  },
  Count: {
    color: colors.palette.black80,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.semibold
  },
})
