import { Dimensions, ImageStyle, StyleSheet, ViewStyle } from 'react-native'

import { colors } from '@theme'

const width = Dimensions.get('window').width

export const styles = StyleSheet.create({

  CardViewContainer: {
    width: 288,
    height: 129,
    // marginHorizontal: 17
  } as ViewStyle,

  CardView: {
    width: '100%',
    height: '100%',
  } as ViewStyle,

  PaginationContainer: {
    marginTop: 20
  } as ViewStyle,

})
