import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    padding: 20,
    paddingBottom: 50,
  },

  Header: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    textAlign: 'center',
  },

  Row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginVertical: 10,
  },

  Button: {
    marginHorizontal: 4,
    marginVertical: 2,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 3,
    paddingVertical: 5,
    width: Device.screenWidth / 4,
    alignSelf: 'center'
  },

  ButtonTitle: {
    fontSize: 12,
    color: colors.palette.white
  },

  RecordedInfo: {
    fontSize: 13,
    fontFamily: fonts.medium
  },

  Column: {
    flex: 1,
    alignItems: 'center'
  },

  CompressionInfoHeader: {
    marginBottom: 20,
    fontSize: 12,
    fontFamily: fonts.medium,
  },

  CompressionInfo: {
    marginBottom: 20,
    fontSize: 12,
    fontFamily: 'Courier',
  },

  ProgressContainer: {
    height: 5,
    backgroundColor: colors.palette.gray,
    width: '100%',
    borderRadius: 5,
    marginVertical: 10,
    overflow: 'hidden'
  },

  Progress: {
    height: 5,
    backgroundColor: colors.palette.blue,
    borderRadius: 5,
  },
})
