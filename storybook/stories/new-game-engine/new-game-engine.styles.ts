import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  HeaderButton: {
    flex: 1,
    marginVertical: 5,
    marginHorizontal: 10,
  },
  Button: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ZoomListContainer: {
    borderWidth: 1,
    marginTop: 10,
  },
  CashListContainer: {
    borderWidth: 1,
    marginTop: 40,
  },
  TableContainer: {
    borderWidth: 1,
    marginTop: 40,
    paddingTop: 10,
    paddingBottom: 10,
    marginBottom: 20,
  },
  TableButton: {
    borderWidth: 1,
    paddingHorizontal: 15,
    marginHorizontal: 6,
    marginVertical: 5,
  },
  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  BuyInInput: {
    borderWidth: 1,
    width: '90%',
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  RaisedAmountInput: {
    borderWidth: 1,
    width: '50%',
    paddingHorizontal: 5,
  },
  BuyInButton: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  AddUserButton: {
    width: 30,
    height: 30,
    borderWidth: 1,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '60%',
    marginVertical: 20,
  },
  Center: {
    alignItems: 'center',
    marginVertical: 10,
  },
  AddButton: {
    fontSize: 20,
  },
  UserInfo: {
    borderWidth: 1,
    borderRadius: 4,
    textAlign: 'center',
    paddingVertical: 2,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  EmptyButton: {
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  Timer: {
    flexDirection: 'row',
    width: 30,
    height: 30,
    borderRadius: 50,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginRight: 10,
  },
  CommonButton: {
    alignSelf: 'flex-start',
    marginLeft: 10,
  },
  Left: {
    flexDirection: 'row',
    flexWrap: "wrap",
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  Seperator: {
    width: '100%',
    borderWidth: 0.5,
    marginTop: 10,
    marginBottom: 20,
  },
})
