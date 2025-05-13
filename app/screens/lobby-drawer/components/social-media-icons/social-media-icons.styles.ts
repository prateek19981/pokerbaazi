import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  IconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    paddingVertical: 12,
    paddingHorizontal: 16
  } as ViewStyle,

  SocialMediaIconContainer: {
    marginHorizontal: 8
  } as ViewStyle,

  SocialMediaIcon: {
    width: 28,
    height: 28
  } as ImageStyle

})
