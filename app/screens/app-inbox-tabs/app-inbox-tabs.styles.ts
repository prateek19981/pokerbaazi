import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ContainerStyle: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.palette.white,
    marginTop: -16
  },

  WidgetContainer: {
    marginTop: 16,
    marginBottom: -16
  },

  FlatlistStyle: {
    width: '100%',
    flex: 1,
    backgroundColor: colors.palette.white,
  },

  ContentContainerStyle: {
    paddingBottom: 40
  },

  SectionHeaderContainer: {
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    width: '100%',
    backgroundColor: colors.palette.grayF9
  },

  SectionHeaderTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.black212
  },

  ErrorDetail: {
    fontSize: 18,
    fontFamily: fonts.bold,
    textAlign: 'center',
    lineHeight: 27,
  },

  ErrorInfo: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 18
  },

  ErrorContainer: {
    marginTop: Device.screenHeight / 6
  }
})
