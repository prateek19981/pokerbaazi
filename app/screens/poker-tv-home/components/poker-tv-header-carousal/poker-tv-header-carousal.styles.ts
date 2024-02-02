import { StyleSheet } from 'react-native'
import { SECTION_VERTICAL_MARGIN } from '@constants'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  CarousalContainer: { marginBottom: SECTION_VERTICAL_MARGIN },
  PaginationStyle: { marginTop: 5 },
  DividerStyle: { backgroundColor: colors.palette.greyA33, height: 2 },
  PaginationDotStyle: { marginHorizontal: 5 },
  CarouselContainer: { marginBottom: 10 }
})
