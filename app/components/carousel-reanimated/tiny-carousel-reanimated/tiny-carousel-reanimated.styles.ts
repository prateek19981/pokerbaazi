import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  LeaderboardView: {
    marginTop: 10,
    marginBottom: 20,
  } as ViewStyle,

  Dot: {
    borderRadius: 3,
    height: 6,
    width: 6,
    backgroundColor: colors.paginationDotsColor,
    marginHorizontal: -4,
  } as ViewStyle,

  PaginationContainerStyle: {
    marginTop: 8,
    paddingVertical: 0,
  } as ViewStyle,

  HorizontalListContainer: {
    alignItems: 'center'
  } as ViewStyle,

  BannerContainer: {
    marginHorizontal: 20,
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 10,
  } as ViewStyle,

  BannerImage: {
    borderRadius: 8,
    resizeMode: "center",
    overflow: 'hidden',
    flex: 1,
  } as ImageStyle,

})
