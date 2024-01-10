import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    height: 30,
    width: 30,
  },
  HeaderStyle: { backgroundColor: colors.palette.black00, height: Device.statusBarHeight },
  ListContainerStyle: { paddingBottom: 50 },
  Loader: { backgroundColor: colors.palette.blue01F, flex: 1, alignItems: 'center', justifyContent: 'center' },
  FlatList: { flex: 1, backgroundColor: colors.palette.blue01F },
  ErrorDetail: {
    fontSize: 24,
    color: colors.palette.white,
    fontFamily: fonts.bold,
  },
  ErrorContainer: {
    alignSelf: 'center',
    marginTop: 200,
  },
  TranslateButtonContainer: {
    flexDirection: 'row',
    height: 32,
    backgroundColor: colors.palette.blackH24,
    marginHorizontal: 16,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.palette.blackH48,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 0.5,
    borderColor: colors.palette.grey08,
  },
  TranslateText: {
    color: colors.palette.greyBDB,
    fontSize: 14,
    marginRight: 8
  },
  TranslateContainer: {
    paddingVertical: 16,
    backgroundColor: colors.palette.blue01F,
  },
  TranslateIcon: {

  }
})
