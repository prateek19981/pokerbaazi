import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  InfoDataRowWrapper: {
    height: '50%',
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DataItemContainer: {
    marginVertical: 12,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LeftBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: colors.palette.black45,
    width: 1,
    height: '80%',
  } as ViewStyle,

  TopBorder: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.palette.black45,
    height: 1,
    width: 320,
  } as ViewStyle,

  StatsImage: {
    height: 24,
    width: 25,
    marginBottom: 4
  },

  PercentageText: {
    width: '100%',
    textAlign: 'center',
    color: colors.palette.white,
    lineHeight: 18,
    fontSize: 15,
    fontFamily: fonts.medium,
  } as TextStyle,

  CategoryText: {
    color: colors.palette.grey9A,
    lineHeight: 13,
    fontSize: 11,
    fontFamily: fonts.medium,
    marginRight: 2,
  } as TextStyle,
})
