import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  CardViewContainer: {
    width: Device.windowWidth,
    alignItems: 'center',
    borderRadius: 8,
  } as ViewStyle,

  CardView: {
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  LeaderboardView: {
    marginTop: 10,
    marginBottom: 20,
  } as ViewStyle,

  CardViewImage: {
    borderRadius: 8,
    resizeMode: "center",
    overflow: 'hidden',
    position: 'absolute',
    flex: 1,
    zIndex: 200,
  } as ImageStyle,

  CardViewGradient: {
    borderRadius: 8,
    resizeMode: "center",
    position: 'absolute',
    flex: 1,
    zIndex: 100,
  } as ViewStyle,

  Dot: {
    borderRadius: 3,
    height: 6,
    width: 6,
    backgroundColor: colors.paginationDotsColor,
    marginHorizontal: -4,
  } as ViewStyle,

  PaginationContainerStyle: {
    marginTop: -8,
    paddingVertical: 0,
  } as ViewStyle

})
