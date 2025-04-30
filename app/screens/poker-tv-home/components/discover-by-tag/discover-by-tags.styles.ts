import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  MediaBackgroundContainer: {
    width: Device.screenWidth,
    paddingBottom: 16,
    marginBottom: 24,
    height: 'auto',
    paddingHorizontal: 16
  } as ImageStyle,
  MediaContainerWithoutBackground: {
    width: Device.screenWidth,
    marginBottom: 24,
    height: 'auto',
    paddingHorizontal: 16
  } as ImageStyle,
  Container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingVertical: 16,
    paddingBottom: 0
  },
  CardContainer: {
    backgroundColor: colors.palette.white008,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 10
  },
  TagContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 2
  },
  TagText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium
  },
  ExploreMoreText: {
    fontSize: 12,
    lineHeight: 23,
    color: colors.palette.white,
    fontFamily: fonts.medium
  },
  ExploreMoreTextContainer: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.palette.white008,
    alignItems: 'center',
    borderRadius: 8
  },
  Header: {
    paddingTop: 16
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF9E
  } as TextStyle,

  ButtonStyle: {
    width: '100%',
    height: 32,
    backgroundColor: colors.palette.white008,
    marginTop: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
  ButtonTextStyle: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle
})