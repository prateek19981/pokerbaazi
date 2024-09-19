import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  MainBanner: {
    marginHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    borderRadius: 16,
    overflow: 'hidden'
  },
  Textwrapper: {
    alignItems: 'center'
  },
  TextContainer: {
    alignItems: 'center'
  },
  PrimaryText: {
    fontSize: 20,
    lineHeight: 24,
    marginBottom: 2,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  SecondaryText: {
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.greyBDB,
    marginBottom: 12
  },
  Image: { width: 204, height: 139 },
  ButtonContainer: {
    borderWidth: 0,
    backgroundColor: colors.palette.white,
    borderRadius: 6
  },
  ButtonTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 17,
    paddingHorizontal: 18,
    paddingVertical: 11.5,
    color: colors.palette.blue04
  },
  BackgroundImage: {
    borderRadius: 16,
    overflow: 'hidden'
  }
})
