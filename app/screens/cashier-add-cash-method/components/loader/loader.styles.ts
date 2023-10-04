import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  ShimmerPlaceholderContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 12,
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0
  } as ViewStyle,
  RowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,
  Height200: {
    height: 200
  },
  FirstPlaceHolder: {
    height: 32,
    width: 140,
    borderRadius: 14
  },
  SecondPlaceHolder: {
    height: 32,
    width: 100,
    borderRadius: 14
  },
  ThirdPlaceHolder: {
    height: 30,
    width: 140,
    borderRadius: 14
  },
})
