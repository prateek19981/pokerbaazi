import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black1A,
    borderBottomColor: colors.palette.cyan01,
    borderBottomWidth: 1,
  },

  Table: {
    width: Device.tableWidth,
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    flex: 1,
  },

  TableBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  } as ImageStyle,

  Column: {
    flexDirection: 'row',
    // paddingLeft: 0,
    flex: 1,
    // justifyContent: 'center',
  },
  Buttons: {
    // flex: 1,
    height: 150,
    borderTopWidth: 1,
    borderTopColor: colors.palette.black
  },
  Button: {
    marginVertical: 3,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    paddingRight: 5,
  },
  ButtonContainer: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 2,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 3,
  },

  TableButtonTitle: {
    fontSize: 12,
    color: colors.palette.white
  },

  SpinButton: {
    flex: 1,
    marginVertical: 3,
    paddingTop: 5,
    paddingBottom: 5,
  },

  ConfigContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  ConfigButtonContainer: {
    marginHorizontal: 4,
    backgroundColor: colors.palette.blueDC,
  },
})
