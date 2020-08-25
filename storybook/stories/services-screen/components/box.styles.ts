import { StyleSheet } from 'react-native'
import { color } from '../services-screen.styles'

export default StyleSheet.create({
  Body: {
    marginTop: 10,
    paddingTop: 10,
  },
  Container: {
    backgroundColor: color.WHITE,
    borderRadius: 10,
    margin: 5,
    marginLeft: 10,
    marginRight: 10,
    padding: 20,
    zIndex: 4,
  },
  Header: {
    alignItems: "center",
    flexDirection: 'row',
    justifyContent: "center",
  },
  HR: {
    borderTopColor: color.BLACK,
    borderTopWidth: 0.5,
  },
  HeaderLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    textAlign: 'left',
  },
  HeaderRight: {
    alignItems: "flex-end",
    flex: 1,
    justifyContent: 'flex-end',
    textAlign: 'right',
  },
  SubTitle: {
    color: color.GREY_AD,
    marginLeft: 10,
    marginRight: 10,
  },
  Title: {
    fontSize: 16,
  }
})
