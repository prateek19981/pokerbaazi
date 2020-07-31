import { StyleSheet } from 'react-native'
import { color } from '../services-screen.styles'

export default StyleSheet.create({
  body: {
    marginTop: 10,
    paddingTop: 10,
  },
  container: {
    backgroundColor: color.WHITE,
    borderRadius: 10,
    margin: 5,
    marginLeft: 10,
    marginRight: 10,
    padding: 20,
    zIndex: 4,
  },
  header: {
    alignItems: "center",
    flexDirection: 'row',
    justifyContent: "center",
  },
  hr: {
    borderTopColor: color.BLACK,
    borderTopWidth: 0.5,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    textAlign: 'left',
  },
  headerRight: {
    alignItems: "flex-end",
    flex: 1,
    justifyContent: 'flex-end',
    textAlign: 'right',
  },
  subTitle: {
    color: color.GREY_AD,
    marginLeft: 10,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
  }
})
