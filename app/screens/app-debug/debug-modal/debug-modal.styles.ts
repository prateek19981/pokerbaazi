import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.palette.black0090,
    paddingBottom: 50,
    paddingTop: 100,

  } as ViewStyle,

  Button: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.yellow0A,
    borderRadius: 50
  } as ViewStyle,

  CloseButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.yellow0A,
    borderRadius: 5,
    marginHorizontal: 40,
    paddingVertical: 10

  } as ViewStyle,

  ScrollView: {
    paddingHorizontal: 20,
  } as ViewStyle,

})
