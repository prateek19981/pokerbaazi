import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Tab: {
    height: '100%'
  } as ViewStyle,

  TabBar: {
    flex: 1,
    alignItems: 'center',
    height: 38,
    marginTop: 3,
    backgroundColor: colors.palette.black1C
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  ActiveTabIndicator: {
    height: 3,
    width: 45,
    borderRadius: 4
  } as ViewStyle,

  TabLabelContainer: {
    justifyContent: 'center',
    flex: 1
  } as ViewStyle,

  FullFex: {
    flex: 1,
  } as ViewStyle,

  RowDirectionBox: {
    flexDirection: 'row'
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

})
