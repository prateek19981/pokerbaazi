import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  Container: {
    marginHorizontal: 50,
    marginTop: 5,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Line: {
    height: 1,
    width: '20%',
  } as ViewStyle,

  IconLeft: {
    transform: [{ rotate: '-90deg' }, { translateY: 2 }]
  } as ViewStyle,

  IconRight: {
    transform: [{ rotate: '90deg' }, { translateY: 2 }]
  } as ViewStyle,

})
