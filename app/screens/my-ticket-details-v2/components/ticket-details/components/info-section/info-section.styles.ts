import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

const IMAGE_SIZE = 28

export const styles = StyleSheet.create({

  Container: {
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  InfoSectionWrapper: {
    flexDirection: 'row',
    maxWidth: '80%'
  } as ViewStyle,

  InfoImage: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    marginRight: 8
  } as ImageStyle,

  InfoText: {
    fontSize: 12,
    lineHeight: 16,
    flexWrap: 'wrap',
    fontFamily: fonts.regular,
    color: colors.palette.grey313
  } as TextStyle,

  CrossBtn: {
    marginLeft: 8
  } as ViewStyle,

  HitSlop: {
    top: 10,
    bottom: 10,
    left: 10,
    right: 10
  }

})
