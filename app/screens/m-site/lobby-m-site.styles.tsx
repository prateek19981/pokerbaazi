import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.whiteFF,
  } as ViewStyle,

  ScrollableHeaderBackground: {
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  FloatingButtonContainer: {
    position: 'absolute',
    bottom: Device.insetBottom || 10,
    right: 16,
    borderRadius: 100,
    paddingLeft: 16,
    paddingRight: 8,
    paddingVertical: 10,
    backgroundColor: colors.palette.blueF62,
    borderWidth: 1,
    borderColor: colors.palette.greyFF3,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  FloatingButtonText: {
    color: colors.palette.whiteFF,
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '700',
  } as TextStyle,

  FloatingButtonIcon: {
    width: 24,
    height: 24,
    marginLeft: 12,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.whiteFF,
    transform: [{ rotate: '180deg' }],
  } as ViewStyle,

  FlatList: {
    marginBottom: 40,
  },

})
