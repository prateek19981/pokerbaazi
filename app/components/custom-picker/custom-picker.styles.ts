import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ContainerAndroid: {
    backgroundColor: colors.palette.white,
    width: Device.screenWidth / 2,
    alignSelf: 'center',
    maxHeight: 230
    // padding: 20,
  },

  HeightContainerAndroid: {
    maxHeight: Device.screenHeight - 150
  },

  PromptAndroid: {
    paddingLeft: 18,
    paddingVertical: 14,
    fontSize: 22,
    // backgroundColor: colors.palette.blue67,
    backgroundColor: colors.palette.blue67,
    color: colors.palette.white
  },

  ItemContainerAndroid: {
    paddingHorizontal: 18,
    paddingVertical: 14
  },

  SelectedItemContainerAndroid: {
    paddingHorizontal: 18,
    paddingVertical: 14
  },

  ItemLabelAndroid: { fontSize: 18 },

  SelectedItemLabelAndroid: { fontSize: 18 },
  PickerTextView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyBF,
  },
  PickerText: { fontSize: 18 },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderBottomWidth: 4,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.greyBF,
    transform: [{ rotate: '180deg' }],
  },

  ModalStyle: {
    flex: 1,
    margin: 0,
    backgroundColor: colors.transparent,
    ...StyleSheet.absoluteFillObject,
    zIndex: 10
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
    bottom: 0
  } as ViewStyle,

  IOSWrapper: {
    backgroundColor: colors.palette.whiteF8,
    height: 44,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 9,
    flexDirection: 'row',
  } as ViewStyle,

  IOSPromptText: {
    fontSize: 15,
    color: colors.palette.grey8B,
    paddingLeft: 11,
  } as TextStyle,

  IOSDoneText: {
    fontSize: 15,
    color: colors.palette.blueAFF,
  } as TextStyle,

  IosBackground: {
    backgroundColor: colors.palette.white,
  }
})
