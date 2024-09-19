import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Heading: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.grey373,
    marginBottom: 16
  },
  Container: {
    paddingHorizontal: 16,
    backgroundColor: colors.palette.grey4FA,
    paddingTop: 24,
    paddingBottom: 16
  },
  Icon: {
    width: 70,
    height: 70,
    marginRight: 16
  },
  BlockContainer: {
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 8,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.palette.greyE9E
  },
  Title: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.blue04,
    marginBottom: 4
  },
  Desc: {
    fontSize: 12,
    color: colors.palette.grey646
  },
  TextContainer: {
    flex: 1
  },
  BottomBorder0: {
    borderBottomWidth: 0
  }
})
