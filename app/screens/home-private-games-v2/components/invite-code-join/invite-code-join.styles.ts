import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ListHeader: {} as ViewStyle,

  SearchView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  SearchBar: {
    flex: 1,
    height: 45,
    width: '100%',
    justifyContent: 'center'
  } as ImageStyle,

  TextInput: {
    marginTop: -5,
    fontSize: 18,
    fontFamily: fonts.medium,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  } as TextStyle,

  TextInputContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  PlaceHolder: {
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingHorizontal: 4
  },

  JoinImage: {
    width: 80,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  JoinButtonText: {
    color: colors.palette.brown6B,
    fontFamily: fonts.semibold,
    fontSize: 14,
    letterSpacing: 0.28,
    textTransform: 'uppercase',
    marginTop: -7
  } as TextStyle,

  JoinButton: {
    alignItems: 'center',
  },

})
