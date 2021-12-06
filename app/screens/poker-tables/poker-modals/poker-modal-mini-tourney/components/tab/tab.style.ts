import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  TabBar: {
    flex: 1,
    alignItems: 'center',
    height: 38,
    marginTop: 0,
    backgroundColor: colors.palette.black1C
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  ActiveTabIndicator: {
    height: 3,
    width: 45,
    borderRadius: 4
  } as ViewStyle,

  TabLabelContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  FullFex: {
    flex: 1,
  } as ViewStyle,

  RowDirectionBox: {
    flexDirection: 'row'
  } as ViewStyle,

  Loader: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    alignSelf: 'center'
  } as ViewStyle,

  ScreenContainerFlex: {
    height: '100%',
    display: 'flex'
  } as ViewStyle,

  ScreenContainerNone: {
    height: '100%',
    display: 'none'
  } as ViewStyle

})
