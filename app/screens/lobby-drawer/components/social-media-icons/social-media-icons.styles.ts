import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  IconContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    flexWrap: "wrap",
    marginHorizontal: 16,
    paddingBottom: 7,
    paddingTop: 14,
  } as ViewStyle,

  SocialMediaIconContainer: {
    marginHorizontal: 8,
  } as ViewStyle,

  SocialMediaIcon: {
    width: 30,
    height: 30,
  } as ImageStyle,

  Divider: {
    height: 0.5,
  } as ViewStyle,

})
