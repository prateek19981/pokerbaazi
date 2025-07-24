
import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
export const FEATURED_GRADIENT_COLORS = [palette.yellowB68E, palette.yellowFFD59, palette.yellowB68E]

export const styles = StyleSheet.create({
  TournamentContainer: {
    width: Device.windowWidth - 32,
    backgroundColor: colors.palette.brownC27,
    borderColor: colors.palette.white,
    borderRadius: 16,
    overflow: 'hidden',
    alignSelf: 'center',
    marginBottom: 16
  } as ViewStyle,
  TournamentItemHeader: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    gap: 12
  } as ViewStyle,
  Title: {
    flex: 1,
    color: colors.palette.greyD3D,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,
  FeaturedContainer: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    overflow: 'hidden',
    borderRadius: 4,
    alignSelf: 'flex-start'
  } as ViewStyle,
  LinearGradientFeatured: { ...StyleSheet.absoluteFillObject } as ViewStyle,
  FeaturedTitle: {
    color: colors.palette.black,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  TournamentInfoContainer: {
    backgroundColor: colors.palette.black00,
    borderColor: colors.palette.white1F,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
    padding: 16
  } as ViewStyle,
  WinnerTileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: Device.horizontalScreenScale(12)
  } as ViewStyle,

  FinalTableButton: {
    borderWidth: 1,
    borderColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    width: Device.windowWidth - 64,
    borderRadius: 8,
    marginTop: 16
  } as ViewStyleType,

  FinalTableText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14
  } as TextStyle
})
