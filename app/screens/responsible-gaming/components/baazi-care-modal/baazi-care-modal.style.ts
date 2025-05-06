import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,
  MainContainer: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  HeaderText: {
    fontSize: 18,
    lineHeight: 24,
    marginTop: 24,
    marginBottom: 20,
    fontFamily: fonts.semibold
  },
  PointsContainer: {
    marginTop: 20,
    backgroundColor: colors.palette.grey4FA,
    padding: 12,
    borderRadius: 6
  },
  InfoHeader: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    marginBottom: 4
  },
  InfoText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.gre7A7
  },
  icon: {
    width: 44,
    height: 44,
    marginRight: 16
  },
  ButtonContainer: { paddingVertical: 12, backgroundColor: colors.palette.blue04, borderRadius: 8, marginBottom: 34 },
  ButtonText: { fontSize: 16, lineHeight: 19, color: colors.palette.white },
  SecondaryText: {
    marginTop: 8,
    marginBottom: 20,
    fontSize: 10,
    lineHeight: 16,
    color: colors.palette.gre7A7
  },
  InputContainer: {
    borderColor: colors.palette.white,
    padding: 12,
    borderRadius: 6,
    backgroundColor: colors.palette.greyF2

  },
  InputStyle: {
    fontSize: 14,
    color: colors.palette.gre7A7,
    textAlignVertical: 'top',
    padding: 0,
    height: 120,
  },
  CrossContainer: {
    position: 'absolute',
    right: 14,
    top: 19,
    paddingHorizontal: 5,
    zIndex: 2
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.whiteO1
  } as ViewStyle,
  DisabledButton: {
    paddingVertical: 12,
    backgroundColor: colors.palette.greyE9E,
    borderRadius: 8,
    marginBottom: 34,
    borderColor: colors.palette.greyE9E
  }
})
