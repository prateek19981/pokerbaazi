import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
export const FEATURED_GRADIENT_COLORS = ['#B68E4A', '#FFD599', '#B68E4A']

export const styles = StyleSheet.create({
  Container: { flex: 1, backgroundColor: colors.palette.black00 },
  ScreenHeaderContainer: { backgroundColor: colors.palette.transparent },
  NPSHeaderTitle: { color: colors.palette.white, fontSize: 16 },
  SearchAndBlurContainer: {
    paddingHorizontal: 16,
    height: 40,
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden'
  },
  BlurBackgroundIos: { ...StyleSheet.absoluteFillObject, left: 16, right: 16, borderRadius: 8 },
  BlurBackgroundAndroid: {
    ...StyleSheet.absoluteFillObject,
    left: 16,
    right: 16,
    borderRadius: 8,
    opacity: 0.95,
    backgroundColor: colors.palette.blue1CF2
  },
  SearchContainer: {
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    width: '100%'
  },
  InputStyle: { flex: 1, color: colors.palette.white, marginLeft: 12, fontSize: 14 },

  FilterOverlayIcon: {
    marginRight: 6
  },
  ClearSearchContainer: {
    paddingLeft: 8,
    paddingVertical: 8
  },

  Flatlist: {
    flexGrow: 1,
    paddingHorizontal: 16,
    marginTop: 16
  },
  ContentContainer: {
    paddingBottom: 40
  },
  TournamentItemContainer: {
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: 16,
    borderColor: colors.palette.greyD3D30,
    marginBottom: 12,
    overflow: 'hidden'
  },
  TournamentName: { flex: 1, fontSize: 14, color: colors.palette.white },
  TournamentDate: { fontSize: 10, color: colors.palette.gre7A7, marginLeft: 28 },
  FeaturedContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    borderBottomLeftRadius: 16,
    overflow: 'hidden',
    height: 16,
    paddingHorizontal: 12,
    paddingVertical: 4
  },
  GradientBackground: StyleSheet.absoluteFillObject,
  FeaturedText: { fontSize: 8, lineHeight: 8, color: colors.palette.black0F0},

  ErrorImage: {
    height: 124,
    width: 124
  },

  ErrorDetailStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20
  },

  ErrorInfoStyle: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey242
  },

  ActionText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center'
  }
})
