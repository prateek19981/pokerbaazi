import { fonts, colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  ListContentContainer: {
    paddingHorizontal: 16
  },

  ItemContainer: {
    marginVertical: 8
  },

  Container: {
    backgroundColor: colors.palette.white,
    paddingTop: 6
  },

  EmptyViewIcon: {
    height: 100,
    width: 150
  },

  EmptyViewContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    paddingTop: 6,
    paddingHorizontal: 16,
    paddingBottom: 40
  },

  EmptyViewInfo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
    justifyContent: 'center'
  },

  EmptyViewDetail: {
    fontSize: 14,
    lineHeight: 19,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    justifyContent: 'center'
  },
})
