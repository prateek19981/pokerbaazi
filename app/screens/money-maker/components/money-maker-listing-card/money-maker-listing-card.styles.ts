import { colors, fonts, palette } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.palette.yellow016,
    marginHorizontal: 16,
    backgroundColor: colors.palette.black016,
    justifyContent: 'center'
  } as ViewStyle,

  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  } as ViewStyle,

  TitleContainerCarousel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  } as ViewStyle,

  WinnersContainer: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.palette.yellow016,
    backgroundColor: colors.palette.black016,
    paddingHorizontal: 4,
    borderRadius: 16,
    marginTop: 8
  } as ViewStyle,

  TournamentName: {
    flex: 1,
    marginRight: 16,
    color: colors.palette.greyD3D,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  Date: {
    color: colors.palette.orange,
    fontSize: 12
  } as TextStyle,

  Carousel: {
    alignSelf: 'center'

  } as ViewStyle,

  FinalTableButton: { height: 40, borderColor: palette.white, borderRadius: 8, marginTop: 16 } as ViewStyle,

  ButtonTitle: { fontSize: 14, color: palette.white } as TextStyle,

  PaginationDot: { marginHorizontal: 2 } as ViewStyle
})
