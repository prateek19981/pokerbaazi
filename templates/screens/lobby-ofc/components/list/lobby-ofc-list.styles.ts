import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../../../../app/theme'

export const lobbyOfcListStyles = StyleSheet.create({
  Wrapper: {
    flex: 1,
    marginTop: 0,
  } as ViewStyle,

  Gradient: {
    height: 18,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
  } as ViewStyle,

  ContentFlatList: {
    paddingVertical: 6,
  },

  ContentIcon: {
    position: 'absolute',
    top: 1,
    left: 16,
    opacity: 0.9,
  } as ImageStyle,

  EmptyListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContentValue: {
    paddingVertical: 5,
    paddingLeft: 45,
    fontSize: 12,
    color: colors.palette.grey_57,
  } as TextStyle,
})
