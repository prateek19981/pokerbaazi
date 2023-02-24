import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.palette.black,
    height: 64,
  },
  DateContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  timeContainer: {
    flex: 1,
    backgroundColor: colors.palette.black,
    justifyContent: 'center',
  },
  title: {
    fontSize: 10,
    color: colors.dim,
    alignSelf: 'flex-start',
  },
  values: {
    fontSize: 14,
    color: colors.text,
    fontFamily: fonts.semibold,
  },
})
