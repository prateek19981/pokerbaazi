import { types } from 'mobx-state-tree'
import AsyncStorage from '@react-native-community/async-storage'

export const WinnersData = {
  winnersList: [],
  userData: {
    userName: '',
    fullName: '',
    image: '',
    mobile: '',
    location: '',
    regDate: '',
    totalWinnings: 0,
    tournamentsWon: 0,
    tournamentsCashed: 0,
    tournamentsPlayed: 0,
    recentAcitivities: [],
  },
  isLoad: false,
}
