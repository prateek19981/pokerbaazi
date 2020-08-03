import { ViewStyle, StyleSheet } from 'react-native'
import { colors } from '../../theme'

export const styles = StyleSheet.create({
  Full: { flex: 1 } as ViewStyle,

  LinearGradient: {
    height: 25,
  } as ViewStyle,

  ListContainer: {
    flex: 1,
  } as ViewStyle,

  LobbyFooter: {
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  LobbyHeader: {} as ViewStyle,

  LobbyTinyCarousel: {
    // height: 142
  } as ViewStyle,
  BackgroundImage: {
    ...StyleSheet.absoluteFillObject
  },
  Card: {
    alignSelf: 'center',
    borderRadius: 16,
    elevation: 4,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  } as ViewStyle,
  PanelContainer: {
    marginBottom: 10,
    paddingBottom: 10,
    zIndex: 1,
  } as ViewStyle,

  Root: {
    backgroundColor: colors.palette.greyF2,
    // backgroundColor: Color.GREY_F2,
    flex: 1,
    height: '100%'
  } as ViewStyle,

  SafeAreaViewFooter: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

})
