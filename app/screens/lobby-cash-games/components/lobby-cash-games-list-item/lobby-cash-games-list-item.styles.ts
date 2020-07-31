import { ImageStyle, TextStyle, ViewStyle, StyleSheet } from 'react-native'
import { Color } from '../../utils/colors'

export const lobbyCashGamesListItemStyles = StyleSheet.create({
  Wrapper: {
    flex: 1,

    // marginHorizontal: 16,
    // marginTop: 12,
    // marginBottom: 12,

    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.3,
    // shadowRadius: 2.16,
    // elevation: 20,

    // Used this to generate box shadows, which are consistent across iOS/Android:
    // https://ethercreative.github.io/react-native-shadow-generator/
    /* shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.2,
    shadowRadius: 13.16,
    elevation: 20, */
    // IMPORTANT: Do not remove borderRadius!
    // It is required for shadows on Android!
    borderRadius: 8,
  } as ViewStyle,

  PlaceholderGameTypeBadge: {
    width: 75,
    height: 20,
    minWidth: 64,
    position: 'absolute',
    top: -9,
    left: 16,
    // alignItems: 'center',
    // justifyContent: 'center',
    borderRadius: 2,
    // overflow: 'hidden',
  } as ViewStyle,

  GameTypeBadgeBack: {
    position: 'absolute',
    width: 'auto',
    height: 'auto',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 64,
    minHeight: 20,
    position: 'absolute',
    top: 2,
    left: 28,
    // alignItems: 'center',
    // justifyContent: 'center',
    borderRadius: 2,
    overflow: 'hidden',
    // backgroundColor: 'transparent',
    elevation: 1000,
    // zIndex: 90
  } as ViewStyle,

  ContentContainerCard: {
    height: 84,
    overflow: 'visible',
    borderRadius: 8
  } as ViewStyle,
  ContentContainer: {
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: 'red',

    // paddingTop: 23,
    // paddingBottom: 17,
    paddingHorizontal: 16,

    height: 84,
    overflow: 'visible',
    borderRadius: 8
  } as ViewStyle,
  Content: {
    // flex: 1,
    // width: 100,
    // borderWidth: 1,
    // borderColor: 'red',
    // flexDirection: 'row'
    // backgroundColor: 'red'
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: Color.WHITE,
    fontSize: 10,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,

  PlaceholderContent: {
    width: 50,
    height: 20,
  } as ViewStyle,

  ContentIcon: {
    position: 'absolute',
    top: 8,
    left: 0,
    opacity: 0.9,
    width: 16,
    height: 16,
  } as ImageStyle,

  ContentValue: {
    paddingLeft: 20,
    fontSize: 16,
    lineHeight: 32,
    fontFamily: 'FiraSans-Medium',
    opacity: 0.9,
    color: Color.BLACK_27,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: 'FiraSans-Regular',
    color: Color.GREY_9A,
  } as TextStyle,
})
