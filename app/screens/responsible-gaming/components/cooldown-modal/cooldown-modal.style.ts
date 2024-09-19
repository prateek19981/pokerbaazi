import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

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
  HeaderContainer: {
    alignItems: 'center',
    marginTop: 24,
    flexDirection: 'row'
  },
  HeaderText: {
    fontSize: 18,
    lineHeight: 24,
    marginBottom: 4,
    fontFamily: fonts.semibold
  },
  PointsContainer: {
    marginVertical: 20,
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
  ButtonText: { fontSize: 16, lineHeight: 19, color: colors.palette.white }
})
