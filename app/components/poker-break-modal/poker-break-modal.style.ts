import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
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
  FlexDirectionRow: {
    flexDirection: 'row',
    marginVertical: 4,
    alignItems: 'center'
  } as ViewStyle,
  BulletPoint: {
    fontSize: 4,
    color: colors.palette.gre7A7,
    marginRight: 4
  } as TextStyle,
  Tips: {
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
