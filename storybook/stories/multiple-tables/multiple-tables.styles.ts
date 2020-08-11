import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '../../../app/theme'

export const styles = StyleSheet.create({
  TableContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 300,
  } as ViewStyle,

  TableId: {
    fontSize: 16,
    padding: 15,
    color: colors.palette.blue,
  } as TextStyle,

  Logs: {
    fontSize: 16,
    padding: 15,
  } as TextStyle,

  ExitButton: {
    backgroundColor: colors.palette.green22,
    borderWidth: 2,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    width: 100,
  } as ViewStyle,

  HeaderTab: {
    borderWidth: 2,
    borderRadius: 40,
    width: 60,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
  } as ViewStyle,

  HeaderTabFocus: {
    borderColor: colors.palette.blue,
  } as ViewStyle,

  HeaderTabContainer: {
    flexDirection: 'row',
    height: 50,
    margin: 15
  } as ViewStyle,

  JoinSimilarButton: {
    borderWidth: 2,
    borderRadius: 40,
    width: 60,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  JoinSimilarText: {
    textAlign: 'center',
    fontSize: 12,
  } as TextStyle,

  ListItem: {
    paddingTop: 10,
    paddingBottom: 10,
    marginBottom: 10,
    borderBottomColor: colors.palette.grey,
    borderBottomWidth: 2,
  } as ViewStyle,
  ListContainer: {
    flex: 1,
  } as ViewStyle,
  Empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
