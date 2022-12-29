import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions'
import { Api } from '@services'
import { getFormattedCards } from '@utils'

const CACHE_AGE = 60 * 60 * 1000
const pokerShuffleActions = (self) => ({
  setShuffleModalVisible: (value: boolean, showGeneric = false) => {
    if (self.isShuffleModalVisible !== value) {
      self.isShuffleModalVisible = value
      self.showGeneric = showGeneric
    }
  },

  setShuffleLastUpdated: (value: number) => {
    if (self.shuffleLastUpdated !== value) {
      self.shuffleLastUpdated = value
    }
  },

  setAudioPlaying: (value: boolean) => {
    if (self.isAudioPlaying !== value) {
      self.isAudioPlaying = value
    }
  },

  setPokerShuffleGenericData: (data: any) => {
    self.withdrawInterval = data.withdrawInterval || self.withdrawInterval
    self.mostUsedByAllEmojiId = data.mostUsedByAllEmojiId || self.mostUsedByAllEmojiId
    self.mostUsedByAllThrowableId = data.mostUsedByAllThrowableId || self.mostUsedByAllThrowableId
    self.overallTourneyStats = data.overallTourneyStats || self.overallTourneyStats
  },

  fetchPokerShuffleData: flow(function* () {
    if (self.shuffleLastUpdated + CACHE_AGE < Date.now()) {
      try {
        const { msg } = yield Api.getPokerShuffleData()
        const data = msg?.response?.data

        if (data) {
          self.shuffleLastUpdated = Date.now()

          self.isNewUser = data.is_new_user
          self.favouriteEmojiId = data.favourite_emoji_id

          if (data.best_rival) {
            self.bestRival = {
              userId: data.best_rival.user_id,
              username: data.best_rival.username,
              avatarId: data.best_rival.avatar_id,
            }
          }

          if (data.fav_opp) {
            self.favouriteOpponent = {
              userId: data.fav_opp.user_id,
              username: data.fav_opp.username,
              avatarId: data.fav_opp.avatar_id,
            }
          }

          if (data.best_friend) {
            self.bestFriend = {
              userId: data.best_friend.user_id,
              username: data.best_friend.username,
              avatarId: data.best_friend.avatar_id,
              handsCount: data.best_friend.hands_count,
            }
          }

          if (data.career_stats?.cash) {
            const cashStatsResponse = data.career_stats?.cash
            self.careerStatsCash = {
              cashWonAmount: cashStatsResponse.cash_won_amount,
              handsCount: cashStatsResponse.played_hands_count,
            }
            if (cashStatsResponse.best_hand) {
              self.careerStatsCash = {
                ...self.careerStatsCash,
                bestHand: {
                  wonAmount: cashStatsResponse.best_hand.won_amount,
                  date: cashStatsResponse.best_hand.date,
                  miniGameTypeId: cashStatsResponse.best_hand.minigames_type_id,
                  gameType: cashStatsResponse.best_hand.game_type,
                  holeCards: getFormattedCards(cashStatsResponse.best_hand.hole_cards),
                  tableCards: getFormattedCards(cashStatsResponse.best_hand.table_cards),
                  tableCardsRit: getFormattedCards(cashStatsResponse.best_hand.table_cards_rit),
                },
              }
            }
          }

          if (data.career_stats?.tour) {
            const tourneyStatsResponse = data.career_stats?.tour
            self.careerStatsTourney = {
              tourneyWonAmount: tourneyStatsResponse.won_amount,
              tourneyCashedCount: tourneyStatsResponse.cashed_count,
              tourneyPlayedCount: tourneyStatsResponse.played_count,
              tourneyWonCount: tourneyStatsResponse.won_count,
            }
            if (tourneyStatsResponse.biggest_won) {
              self.careerStatsTourney = {
                ...self.careerStatsTourney,
                tourneyBiggestWon: {
                  amount: tourneyStatsResponse.biggest_won.amount,
                  name: tourneyStatsResponse.biggest_won.name,
                  startDate: tourneyStatsResponse.biggest_won.start_date,
                },
              }
            }

            if (tourneyStatsResponse.biggest_played) {
              self.careerStatsTourney = {
                tourneyBiggestPlayed: {
                  amount: tourneyStatsResponse.biggest_played.amount,
                  name: tourneyStatsResponse.biggest_played.name,
                  startDate: tourneyStatsResponse.biggest_played.start_date,
                },
              }
            }
          }

          if (data.state_heroes) {
            self.stateHeroes = {
              state: data.state_heroes.state,
              tourneyHeroes: data.state_heroes.tour_users
                ?.filter((hero) => hero.username)
                .map((hero) => ({
                  userId: hero.user_id,
                  username: hero.username,
                  rank: hero.rank,
                  avatarId: hero.avatar_id,
                })),
              cashHeroes: data.state_heroes.cash_users
                ?.filter((hero) => hero.username)
                .map((hero) => ({
                  userId: hero.user_id,
                  username: hero.username,
                  rank: hero.rank,
                  avatarId: hero.avatar_id,
                })),
            }
          }
        }
      } catch (error) {
        console.log(error)
      }
    }
  }),

  clearPokerShuffleData: () => {
    self.isShuffleModalVisible = false
    self.shuffleLastUpdated = 0
    self.isNewUser = true
    self.bestRival = null
    self.favouriteOpponent = null
    self.bestFriend = null
    self.favouriteEmojiId = null
    self.mostUsedByAllEmojiId = null
    self.mostUsedByAllThrowableId = null
    self.careerStatsCash = null
    self.careerStatsTourney = null
    self.stateHeroes = null
    self.overallTourneyStats = null
    self.withdrawInterval = null
  },
})
export const PokerShuffledModel = types
  .model('PokerShuffledStore')
  .extend(withRootStore)
  .actions(pokerShuffleActions)
  .volatile(() => ({
    isShuffleModalVisible: false,
    showGeneric: false,
  }))
  .props({
    shuffleLastUpdated: 0,
    isNewUser: true,
    isAudioPlaying: true,
    bestRival: types.frozen(null),
    favouriteOpponent: types.frozen(null),
    bestFriend: types.frozen(null),
    favouriteEmojiId: types.frozen(null),
    careerStatsCash: types.frozen(null),
    careerStatsTourney: types.frozen(null),
    stateHeroes: types.frozen(null),
    withdrawInterval: 30,
    mostUsedByAllEmojiId: 2,
    mostUsedByAllThrowableId: 102,
    overallTourneyStats: types.frozen({
      minAmount: '1 LAC',
      usersWonMinAmount: 1286,
      totalDistributedAmount: '311 Crore',
      topPerformer: {
        username: 'K C Rohit (Huskaral)',
        tourneyName: 'G.O.A.T 2022',
        prizeWon: '94.68 LAC',
        imageUrl: 'https://mobile.pokerbaazi.com/config/assets/others/goat-winner.jpg'
      },
    }),
  })
