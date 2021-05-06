import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ContainerAndroid: {
    backgroundColor: colors.palette.white,
    padding: 20,
  },
  PromptAndroid: { padding: 5, fontSize: 18 },

  ItemContainerAndroid: {
    padding: 5
  },

  SelectedItemContainerAndroid: {
    padding: 5,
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
