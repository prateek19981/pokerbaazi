import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
  },

  RowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },

  ColumnContainer: {
    flex: 0.35,
  },

  GameTypeColumn: {
    justifyContent: 'center',
  },

  GameTypeTextContainer: {
    width: 64,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 2,
    borderRadius: 2,
  },

  GameTypeText: {
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  },

  DateText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyA9A,
    marginTop: 4,
    lineHeight: 12,
  },

  GenericColumn: {
    alignItems: 'center',
    flex: 0.25,
  },

  Divider: {
    position: 'absolute',
    bottom: 0,
    left: 16,
    right: 16,
    backgroundColor: colors.palette.grey70,
    height: 1,
    opacity: 0.14,
  },

  GenericColumnText: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.black,
  },
})
