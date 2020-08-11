import { TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../theme'

export const styles = {

  Container: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  Header: {
    alignItems: 'center',
    borderBottomWidth: 0,
    paddingHorizontal: 21,
    backgroundColor: colors.palette.blue04,
    height: 100,
    marginBottom: 12,
  } as ViewStyle,

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  HeaderRightIcon: {
    height: 24,
    width: 24,
    marginLeft: 24,
  } as ViewStyle,

  HeaderView: {
    backgroundColor: colors.palette.blue04,
    borderBottomWidth: 0,
    paddingHorizontal: 20,
  } as ViewStyle,

  TitleText: {
    fontSize: 18,
    fontFamily: fonts.regular, // Does not apply for headerTitleStyle!
    color: colors.palette.white,
  } as TextStyle,

  Contents: {
    justifyContent: 'center',
    flex: 1,
    alignItems: 'center'
  } as ViewStyle

}
