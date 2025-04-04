import { StyleSheet } from 'react-native'
import { palette } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    width: Device.windowWidth,
    alignSelf: 'center',
    marginBottom: 30,
    backgroundColor: palette.whiteF14
  },

  NoPaddingTop: {
    paddingTop: 10
  },

  ViewMoreContainer: {
    backgroundColor: palette.whiteF14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    height: 32,
    borderRadius: 32,
    overflow: 'hidden'
  },

  ViewMoreText: {
    fontSize: 12,
    color: palette.white,
    marginRight: 4
  },

  IconStyle: {
    transform: [{ rotate: '270deg' }]
  },

  GradientContainer: {
    height: 114,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'absolute',
    top: -114
  },

  SmallListExtraPadding: {
    paddingBottom: 200 + 24
  } // offseting nopadding top
})
