import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'
export const FEATURED_GRADIENT_COLORS = ['#B68E4A', '#FFD599', '#B68E4A']
export const YESTERDAY_GRADIENT_COLORS = [colors.palette.transparent, colors.palette.black2820, colors.palette.transparent]

export const FILTER_SELECTED_COLOR = colors.palette.white
export const FILTER_NOT_SELECTED_COLOR = colors.palette.gre7A7
export const FILTER_DISABLED_COLOR = colors.palette.black212

export const styles = StyleSheet.create({
  NoFilterContainer: {
    height: 32,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12
  },

  FilterGroup: {
    gap: 12,
    height: 32,
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginVertical: 16
  },

  GradientContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0
  },

  AbsoluteCalendar: {
    position: 'absolute'
  },

  FilterSelected: {
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: FILTER_SELECTED_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  FilterNotSelected: {
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: FILTER_NOT_SELECTED_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  FilterDisabled: {
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: FILTER_DISABLED_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },

  FilterTextSelected: {
    color: FILTER_SELECTED_COLOR,
    marginLeft: 4
  },
  FilterTextNotSelected: {
    color: FILTER_NOT_SELECTED_COLOR,
    marginLeft: 4
  },
  FilterTextDisabled: {
    color: FILTER_DISABLED_COLOR,
    marginLeft: 4
  },

  PickerContainer: {
    padding: 15,
    paddingBottom: 0
  },

  PickerModal: {
    justifyContent: 'center'
  }
})
