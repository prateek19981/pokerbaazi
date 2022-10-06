import { StyleSheet } from 'react-native'
import { colors } from '@theme'

export default StyleSheet.create({
  Body: {
    marginTop: 10,
    paddingTop: 10,
  },
  Container: {
    backgroundColor: colors.palette.white,
    borderRadius: 10,
    margin: 5,
    marginLeft: 10,
    marginRight: 10,
    padding: 20,
    zIndex: 4,
  },
  Header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  HR: {
    borderTopColor: colors.palette.black,
    borderTopWidth: 0.5,
  },
  HeaderLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    textAlign: 'left',
  },
  HeaderRight: {
    alignItems: 'flex-end',
    flex: 1,
    justifyContent: 'flex-end',
    textAlign: 'right',
  },
  SubTitle: {
    color: colors.palette.whiteAD,
    marginLeft: 10,
    marginRight: 10,
  },
  Title: {
    fontSize: 16,
  }
})
