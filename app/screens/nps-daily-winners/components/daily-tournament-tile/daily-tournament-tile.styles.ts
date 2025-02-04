
import { HEADER_HEIGHT } from '@components'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'
export const FEATURED_GRADIENT_COLORS = ['#B68E4A', '#FFD599', '#B68E4A']

export const styles = StyleSheet.create({
  // tournament contianer
  TournamentContainer: {
    width: Device.windowWidth - 32,
    backgroundColor: colors.palette.brownC27,
    borderColor: colors.palette.white,
    borderRadius: 16,
    overflow: 'hidden',
    alignSelf: 'center',
    marginBottom: 16
  },
  TournamentItemHeader: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    gap: 12
  },
  Title: {
    flex: 1,
    color: colors.palette.greyD3D,
    fontSize: 14,
    fontFamily: fonts.medium
  },
  FeaturedContainer: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    overflow: 'hidden',
    borderRadius: 4,
    alignSelf: 'flex-start'
  },
  LinearGradientFeatured: { ...StyleSheet.absoluteFillObject },
  FeaturedTitle: {
    color: colors.palette.black,
    fontSize: 12,
    fontFamily: fonts.medium
  },

  TournamentInfoContainer: {
    backgroundColor: colors.palette.black00,
    borderColor: colors.palette.white1F,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
    padding: 16
  },
  WinnerTileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: Device.horizontalScreenScale(12)
  },

  FinalTableButton: {
    borderWidth: 1,
    borderColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    width: Device.windowWidth - 64,
    borderRadius: 8,
    marginTop: 16
  },

  FinalTableText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14
  }
})
