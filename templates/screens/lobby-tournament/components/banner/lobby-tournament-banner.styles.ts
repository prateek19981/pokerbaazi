import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '../../../../../app/theme'

export const lobbyTournamentBannerStyles = StyleSheet.create({
  Wrapper: {
    justifyContent: 'center',
  } as ViewStyle,

  Slider: {
    width: '100%',
    overflow: 'visible',
  } as ViewStyle,

  SliderContentContainer: {
    paddingLeft: 1,
    paddingRight: 40,
  } as ViewStyle,

  PaginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  PaginationDot: {
    borderRadius: 3,
    height: 6,
    width: 6,
    marginHorizontal: 5,
    backgroundColor: colors.palette.grey_50,
  } as ViewStyle,
  BannerView: {
    width: 288,
    height: 66,
    backgroundColor: colors.palette.transparent,
    overflow: 'visible',
  } as ViewStyle,
})
