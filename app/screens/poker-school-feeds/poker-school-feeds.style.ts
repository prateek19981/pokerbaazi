import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  Container: { marginBottom: 32 },

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  Filter: {
    paddingVertical: 15,
  } as ViewStyle,

  MH: {
    marginHorizontal: 25,
  } as ViewStyle,

  Description: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: 32,
    marginTop: 10,
    alignItems: 'center',
  } as ViewStyle,

  DescriptionContainer: {
    marginTop: 20,
    marginLeft: 15,
    width: 289,
  } as ViewStyle,

  ViewsText: {
    fontSize: 11,
    lineHeight: 18,
    color: colors.palette.grey999,
  } as TextStyle,

  IframeContainer: {
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  MarginDot: {
    marginHorizontal: 5,
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1,
  } as ViewStyle,
})
