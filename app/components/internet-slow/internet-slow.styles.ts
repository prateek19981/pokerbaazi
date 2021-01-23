import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'flex-end',
    margin: 0,
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.greyE5,
  } as ViewStyle,

  SlowConnectionImage: {
    resizeMode: 'contain',
    width: 150,
    height: 96,
  } as ImageStyle,

  SlowConnectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.palette.grey61,
    lineHeight: 30,
  } as TextStyle,

  SlowConnectionSubTitle: {
    fontSize: 12,
    color: colors.palette.grey97,
  } as TextStyle,

  CloseIconContainer: {
    width: 25,
  } as ViewStyle,

  CloseButton: {
    marginTop: 11,
    marginBottom: 11,
  },

  SlowConnectionTitleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,
})
