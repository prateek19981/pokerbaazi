import { createStyleSheet, fonts } from '@theme'
import { ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,
  Dragger: {
    backgroundColor: colors.palette.white,
    height: 4,
    width: 52,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 6,
    borderRadius: 16
  } as ViewStyle,
  MainContainer: {
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.palette.black00,
    width: '100%',
    paddingBottom: 34
  },
  HeadingText: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    lineHeight: 24,
    color: colors.palette.white,
    paddingTop: 24,
    paddingBottom: 20
  },
  MedalContainer: { paddingHorizontal: 12, paddingTop: 4, paddingBottom: 12, backgroundColor: colors.palette.black212, borderRadius: 6, marginBottom: 34 },
  Row: { flexDirection: 'row', marginTop: 8, alignItems: 'center' },
  MedalText: { fontSize: 14, lineHeight: 17, color: colors.palette.white },
  MedalPointsText: { fontSize: 14, lineHeight: 17, color: colors.palette.white, fontFamily: fonts.semibold },
  MedalIcon: { width: 20, height: 22, marginRight: 8 },
  PaddingTop: {
    paddingTop: 8
  },
  PointText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    lineHeight: 17,
    color: colors.palette.white,
    paddingVertical: 10
  }
}))
