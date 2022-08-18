import { StyleSheet, Platform, StatusBar } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  SubContainer: {
    flex: 1,
  },
  LottieWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 200,
  },
  SubTitle: {
    fontSize: 14,
    marginLeft: 10,
    marginRight: 10,
    color: colors.palette.whiteAD,
  },
  ButtonText: {
    textAlign: 'center',
    color: colors.palette.whiteAD,
    fontSize: 14,
    fontWeight: '100',
  },
  version: {
    fontSize: 14,
    marginLeft: 10,
    marginRight: 10,
    color: colors.palette.whiteAD,
  },
  SendEvent: {
    textAlign: 'right',
  },
  Loader: {
    marginLeft: 10,
    marginRight: 10,
  },
  UpdateText: {
    textAlign: 'right',
  },
  ConvertText: {
    textAlign: 'right',
  },
  FetchLocationText: {
    textAlign: 'right',
  },
  AlignRight: {
    textAlign: 'right',
  },
  Row: {
    flexDirection: 'row',
  },
  Indicator: {
    marginLeft: 10,
    marginRight: 10,
  },
  MR20: {
    marginRight: 20,
  },
})
