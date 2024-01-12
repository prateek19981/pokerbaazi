import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
  },
  FilterContainer: {
    backgroundColor: colors.palette.greyF2,
  },
  ListContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  ListCardContainer: {
    paddingTop: 10,
  },
  FilterWrapper: {
    marginHorizontal: -16,
    paddingLeft: 16,
    marginTop: Device.verticalScale(10),
    marginBottom: 16
  } as ViewStyle,
  FilterItem: {
    minHeight: 44,
    minWidth: 60,
    padding: 0,
  },
})
