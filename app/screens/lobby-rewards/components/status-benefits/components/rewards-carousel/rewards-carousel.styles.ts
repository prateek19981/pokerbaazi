import { Dimensions, ImageStyle, StyleSheet, ViewStyle } from 'react-native'

import { colors } from '@theme'

const width = Dimensions.get('window').width

export const styles = StyleSheet.create({

  CardViewContainer: {
    marginLeft: -10,
    width: 288,
    height: 146
  } as ViewStyle,

  CardView: {
    width: '100%',
    height: '100%',
  } as ViewStyle,

  CardViewImage: {
    width: 288,
    height: 146,
    // borderRadius: 8,
    // resizeMode: "center",
    // overflow: 'hidden',
    // position: 'absolute',
    // flex: 1,
    // zIndex: 200,
  } as ImageStyle,

  PaginationContainer: {
    // marginBottom: -6,
    marginLeft: 288 - 240
  } as ViewStyle,

})
