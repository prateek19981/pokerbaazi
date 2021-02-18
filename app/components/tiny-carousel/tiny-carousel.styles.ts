import { Dimensions, ImageStyle, StyleSheet, ViewStyle } from 'react-native'

import { colors } from '@theme'

const width = Dimensions.get('window').width

export const styles = StyleSheet.create({

  CardViewContainer: {
    width,
    alignItems: 'center',
    borderRadius: 8,
  } as ViewStyle,

  CardView: {
    marginTop: 10,
    marginBottom: 20,
    width: width - 30,
    borderRadius: 8,
    height: 66,
    alignItems: 'center',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  CardViewImage: {
    width: 330,
    height: 70,
    borderRadius: 8,
    resizeMode: "center",
    overflow: 'hidden',
    position: 'absolute',
    flex: 1,
    zIndex: 200,
  } as ImageStyle,

  CardViewGradient: {
    width: 330,
    height: 70,
    borderRadius: 8,
    resizeMode: "center",
    position: 'absolute',
    flex: 1,
    zIndex: 100,
  } as ViewStyle,

  PaginationContainer: {
    marginBottom: 14,
  } as ViewStyle,

})
