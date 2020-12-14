import { types } from 'mobx-state-tree'

export const LeaderBoardStoreData = {
  selectedIndex: 0,
  leaderboardHeader: [],
  leaderboarduserlist: [],
  currentUser: {
    rank: 32,
    fullName: 'fullName',
    img: 'img',
    mobile: 'mobile',
    location: 'location',
    regDate: 'regDate',
    gameName: 'gameName',
    totalWinnings: 20,
    tournamentsWon: 20,
    tournamentsCashed: 30,
    tournamentsPlayed: 50,
    username: 'username',
    points: 30,
    prize: 'prize',
  },
  selectedLeaderboardListIndex: -1,

}
