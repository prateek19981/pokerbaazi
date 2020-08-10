import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
  TabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,

  TextStyle: {
    fontSize: 10,
    marginVertical: 5,
  } as TextStyle,

  IndicatorStyle: {
    height: 3,
    width: 52,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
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
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  IconBack: {
    height: 40,
    width: 40
  },
})
