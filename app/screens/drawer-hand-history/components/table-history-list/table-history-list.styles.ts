import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { HAND_HISTORY_LIST_PADDING_BOTTOM } from '@constants'

export const styles = StyleSheet.create({
  FullFlex: {
    flex: 1,
    backgroundColor: colors.palette.white,
    paddingBottom: 20 * Device.tableScale
  } as ViewStyle,

  FilterContainer: {
    paddingLeft: 12
  } as ViewStyle,

  RightIcon: {
    marginLeft: 4,
    marginTop: 2
  } as ViewStyle,

  DaysFilterMargin: { marginRight: 16 } as ViewStyle,

  ListContainer: {
    flex: 1
  } as ViewStyle,

  ListContentContainer: {
    paddingTop: 10,
    paddingHorizontal: 16,
    paddingBottom: HAND_HISTORY_LIST_PADDING_BOTTOM
  } as ViewStyle,

  EmptyListMessage: {
    color: colors.palette.blue04,
    fontSize: 18,
    fontFamily: fonts.medium,
    lineHeight: 27,
    paddingHorizontal: 0
  } as TextStyle,

  EmptyListStyle: {
    alignSelf: 'center'
  } as ViewStyle,

  EmptyListInfo: {
    color: colors.palette.black212,
    fontSize: 16,
    lineHeight: 24,
    paddingHorizontal: 0
  } as TextStyle,

  ActionText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24
  } as TextStyle,

  ActionButton: {
    backgroundColor: colors.palette.blue04,
    paddingVertical: 12,
    paddingHorizontal: 100,
    borderRadius: 8
  } as ViewStyle,

  CustomStyles: {
    marginBottom: 16
  } as ViewStyle,

  MainInfo: {
    padding: 16,
    elevation: 2
  } as ViewStyle
})
