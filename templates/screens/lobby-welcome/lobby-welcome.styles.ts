import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '../../../app/theme'

export default StyleSheet.create({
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

  LobbyTinyCarousel: {} as ViewStyle,

  PanelContainer: {
    marginBottom: 10,
    paddingBottom: 10,
    zIndex: 1,
  } as ViewStyle,

  Root: {
    backgroundColor: colors.palette.grey_F2,
    flex: 1,
    height: '100%',
  } as ViewStyle,

  SafeAreaViewFooter: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

})
