import { StyleSheet } from 'react-native'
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
  PromptAndroid: {
    paddingLeft: 18,
    paddingVertical: 14,
    fontSize: 22,
    // backgroundColor: colors.palette.blue67,
    backgroundColor: colors.palette.blue67,
    color: colors.palette.white
  },

  ItemContainerAndroid: {
    paddingLeft: 18,
    paddingVertical: 14
  },

  SelectedItemContainerAndroid: {
    paddingLeft: 18,
    paddingVertical: 14
  },

  ItemLabelAndroid: { fontSize: 18 },

  SelectedItemLabelAndroid: { fontSize: 18 },
  PickerTextView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDB,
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
    borderBottomColor: colors.palette.greyDB,
    transform: [{ rotate: '180deg' }],
  },
})
