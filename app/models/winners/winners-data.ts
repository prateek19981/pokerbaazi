import { types } from 'mobx-state-tree'
import AsyncStorage from '@react-native-community/async-storage'
export const userData = {
  userName: '',
  fullName: '',
  image: 1,
  mobile: '',
  location: '',
  regDate: '',
  totalWinnings: 0,
  tournamentsWon: 0,
  tournamentsCashed: 0,
  tournamentsPlayed: 0,
  recentAcitivities: [],
}
export const WinnersData = {
  winnersList: [],
  userData,
  isLoad: false,
}
