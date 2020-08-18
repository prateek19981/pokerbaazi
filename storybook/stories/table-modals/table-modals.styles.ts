import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const styles = StyleSheet.create({
  Table: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  MarkupContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
  },

  MarkupButton: {
    width: 120,
    marginVertical: 5,
  },

  StoryDescription: {
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: fonts.regular,
  } as TextStyle,

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 11,
  } as ViewStyle,

  LoginButton: {
    margin: 1,
    width: 100,
  } as ViewStyle,

  LoginTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  } as TextStyle,

  LoginButtonContainer: {
    width: 100,
  } as ViewStyle,
})
