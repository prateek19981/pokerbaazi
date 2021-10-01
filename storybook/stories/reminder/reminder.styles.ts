import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    padding: 20,
    paddingBottom: 50
  },

  Row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginVertical: 10
  },

  Column: {
    flex: 1,
    alignItems: 'center'
  },

  Button: {
    marginVertical: 3,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    paddingRight: 5,
  },
  RecordButtonContainer: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 2
  },

  PlayButtonContainer: {
    width: '45%',
    marginHorizontal: 4,
    marginVertical: 2
  },

  StopButtonContainer: {
    // width: '30%',
    marginHorizontal: 4,
    marginVertical: 2
  },
  TableButtonTitle: {
    fontSize: 12,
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
  Header: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  },
  RecordedInfo: {
    fontSize: 13,
    fontFamily: fonts.medium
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
})
