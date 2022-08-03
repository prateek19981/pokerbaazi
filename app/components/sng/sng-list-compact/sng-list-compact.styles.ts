import { StyleSheet, ViewStyle } from 'react-native'

const AVATAR_IMAGE_SIZE = 56
const BORDER_RADIUS = 16

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SngScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  ShimmerContainer: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: 130,
    width: 200,
    marginBottom: 16,
    borderRadius: 12,
  } as ViewStyle,
})
