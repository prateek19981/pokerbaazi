import { StyleSheet } from 'react-native'
import { colors } from '@theme'
export const styles = StyleSheet.create({
  Conteiner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black
  },
  Row: {
    flexDirection: 'row',
  },
  Buttons: {
    position: 'absolute',
    top: 20,
    left: 10
  },
  Button: {
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 5,
    paddingRight: 5,
  },
  ButtonContainer: {
    margin: 4,
  },
  ButtonTitle: {
    fontSize: 12,
  }
})
