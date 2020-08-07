import { TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../theme'

export const styles = {

  Container: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  HeaderActions: {
    flexDirection: 'row',
  } as ViewStyle,

  HeaderActionIcon: {
    marginLeft: 8,
  } as ViewStyle,

  HeaderView: {
    backgroundColor: colors.palette.blue04,
    borderBottomWidth: 0,
    paddingHorizontal: 20,
  } as ViewStyle,

  TitleText: {
    fontSize: 12,
    // fontFamily: fonts.regular, // Does not apply for headerTitleStyle!
    color: colors.palette.white,
  } as TextStyle,

  ScreenContent: {
    justifyContent: 'center',
    flex: 1,
    alignItems: 'center'
  } as ViewStyle

}
