import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  MainBanner: {
    marginHorizontal: 16,
    paddingVertical: 21,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    borderRadius: 16,
    overflow: 'hidden'
  },
  Textwrapper: {
    alignItems: 'flex-start'
  },
  TextContainer: {},
  PrimaryText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  SecondaryText: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.white,
    marginBottom: 12
  },
  Image: { width: 68, height: 88, marginRight: 10 },
  ButtonContainer: {
    borderWidth: 0,
    backgroundColor: colors.palette.white,
    borderRadius: 6
  },
  ButtonTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 17,
    paddingHorizontal: 20.5,
    paddingVertical: 6.5,
    color: colors.palette.blue04
  },
  BackgroundImage: {
    borderRadius: 16,
    overflow: 'hidden'
  }
})
