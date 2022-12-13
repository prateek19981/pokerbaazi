import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Row: {
    flexDirection: 'row',
  },
  CheckboxContainer: {
    flexDirection: 'row',
    paddingBottom: 24,
    flexWrap: 'wrap'
  },

  Checkbox: {
    width: 90,
    padding: 0,
    borderWidth: 0,
    backgroundColor: colors.palette.transparent,
  },
  Button: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 2,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 3,
    paddingVertical: 10,
  },
  ButtonTitle: {
    fontSize: 12,
    color: colors.palette.white
  },
  ContainerStyle: {
    width: '50%'
  },
  ResultText: {
    width: '50%',
    alignSelf: 'center',
    textAlign: 'center',
    paddingBottom: 16,
    color: colors.palette.green00
  },

  NoResultText: {
    width: '50%',
    alignSelf: 'center',
    textAlign: 'center',
    paddingBottom: 16,
    color: colors.palette.whiteAD
  }
})
