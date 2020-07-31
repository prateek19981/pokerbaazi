import { ViewStyle, StyleSheet } from 'react-native'

export const lobbyCashGamesListStyles = StyleSheet.create({
  Empty: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center'
  },
  FlatList: {
    flexGrow: 1,
    paddingVertical: 6
  } as ViewStyle,
  Gradient: {
    height: 18,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,
  Placeholder: {
    elevation: 25,
    marginHorizontal: 16,
    marginVertical: 12
  } as ViewStyle,
  Wrapper: {
    flex: 1,
    // justifyContent: 'center',
    // marginVertical: 12,
    // padding: 0,
    // margin: 0,
    // paddingVertical: 12,
    // paddingHorizontal: 16,
    // marginHorizontal: 16,
    // marginTop: 12,
    // marginBottom: 12,
    // overflow: 'hidden',
  } as ViewStyle,
  FlatListHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  } as ViewStyle,
})
