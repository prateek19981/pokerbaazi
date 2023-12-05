import { flow, types } from 'mobx-state-tree'
import { Api } from '@services'
import { withRootStore } from '../extensions'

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

  fetchPokerShuffleData: flow(function* () {

    const { shuffleRefreshTimestamp, shuffleEnabled } = self.rootStore.AppStaticConfigStore.pokerShuffleConfig
    //  TODO: Remove next line before deployment
    self.shuffleLastUpdated = 0

    if (shuffleEnabled && self.shuffleLastUpdated <= shuffleRefreshTimestamp) {
      try {
        const { msg } = yield Api.getPokerShuffleData()
        if (msg) {
          self.shuffleLastUpdated = Date.now()
          self.personalData = msg.personalData
          self.publicData = msg.publicData
        }
      } catch (error) {
        console.log(error)
      }
    }
  }),

  clearPokerShuffleData: () => {
    self.isShuffleModalVisible = false
    self.shuffleLastUpdated = 0
    self.personalData = null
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
  .views((self: any) => ({
    get isPersonalVisible() {
      const visiblity = self?.personalData?.noDaysPlayed
      return visiblity
    },
  }))
  .props({
    shuffleLastUpdated: 0,
    isAudioPlaying: true,
    personalData: types.frozen(null),
    publicData: types.frozen({
      withdrawalDuration: 27,
      numberOfRoyalFlush: 7627,
      mostUsedEmojiId: 2,
      mostUsedEmojiIdPercentage: 50.8,
      mostUsedThrowableId: 102,
      mostUsedThrowableIdPercentage: 77.24,
      prizeMoneyDistributed: "4.96 CR",
      prizeMoneyIncreasedPercentage: 59,
      winners10Lac: 96,
      winners20Lac: 24,
      winners30Lac: 17,
      winners1Lac: 5063,

      goatWinner: {
        username: 'Arun Vijay Mutgi',
        amount: "1.49 CR",
        imageUrl: "https://3rd-party-bucket.s3.ap-south-1.amazonaws.com/shuffle-nps-winner/goat_23.webp",
        location: 'Karnataka, Bangalore'
      },
      leaderboards: {
        totalPrize: 838901000,
        prizeLow: 205805000,
        prizeHigh: 185135000,
        prizeMicro: 40471000,
        prizeMid: 332580000,
        prizeVip: 74910000,
      },
      topStates: {
        mostTourneyPlayed: ["West Bengal", "Delhi", "Maharashtra"],
        mostTourneyCashed: ["West Bengal", "Uttar Pradesh", "Delhi"],
        mostTourneyWin: ["West Bengal", "Rajasthan", "Delhi"],
        mostLeaderboardWinnings: ["Maharashtra", "Delhi", "Uttar Pradesh"],
        biggestPotWon: ["Delhi", "Karnataka", "Haryana"]
      }
    })
  })
