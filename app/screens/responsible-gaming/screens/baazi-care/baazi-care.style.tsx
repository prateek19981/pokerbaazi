import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  MainContainer: {
    backgroundColor: colors.palette.white
  },
  Container: {
    padding: 16,
    marginTop: 21
  },
  HeaderContainer: {
    backgroundColor: colors.palette.blue04,
    alignItems: 'center',
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16,
    marginTop: -10
  },
  PrimaryText: {
    color: colors.palette.blue04,
    fontSize: 20,
    lineHeight: 24,
    fontFamily: fonts.bold,
    marginBottom: 8
  },
  SecondaryText: {
    color: colors.palette.grey646,
    fontSize: 14,
    lineHeight: 17,
    marginBottom: 16
  },
  Image: {
    width: 70,
    height: 70,
    marginRight: 4
  },
  Heading: {
    fontSize: 24,
    fontFamily: fonts.bold,
    lineHeight: 24,
    marginVertical: 10,
    color: colors.palette.white,
    marginTop: 20
  },
  Description: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingVertical: 4,
    paddingHorizontal: 20,
    textAlign: 'center',
    marginBottom: 30
  },
  Block: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: colors.palette.greyE9E,
    paddingBottom: 4
  },
  BlockTextContainer: {
    justifyContent: 'center'
  },
  BlockText: {
    color: colors.palette.black212,
    fontSize: 12,
    lineHeight: 15
  },
  ButtonContainer: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    marginHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
    marginTop: 8
  },
  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 17,
    color: colors.palette.white
  },
  ButtonWraper: {
    paddingTop: 8
  },
  InfoText: {
    fontSize: 12,
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.grey8B,
    marginBottom: 32
  },
  flex: {
    flex: 1
  },
  InfoContainer: {
    backgroundColor: colors.palette.grey4FA,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16
  },
  BorderBottomWidth: {
    borderBottomWidth: 1
  }
})
