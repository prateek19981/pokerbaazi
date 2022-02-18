import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  RowContainer: {
    flexDirection: 'row',
    height: 42,
    alignItems: 'center',
    marginBottom: 10,
  },
  ColumnContainer: {
    flex: 0.4
  },
  GameTypeColumn : {
    justifyContent: 'center',
  },
  GameTypeTextContainer: {
    width: 64,
    height: 17,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center'
  },
  GameTypeText: {
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
  },
  DateText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyA9A,
    marginTop: 4,
    lineHeight: 12
  },
  GenericColumn: {
    alignItems: 'center',
    flex: 0.2
  },
  Divider: {
    backgroundColor: colors.palette.grey70,
    height: 1,
    width: '100%',
    opacity: 0.14
  },
  GenericColumnText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black,
  }
})
