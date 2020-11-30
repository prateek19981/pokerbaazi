import { types } from 'mobx-state-tree'

// TODO: need to be change after getting the account-api-invokes
const AchievementCardOne = types.model('AchievementCard', {
  footerText: types.string,
  percentageCompleted: types.number,
  title: types.string,
})
const AchievementCardTwo = types.model('AchievementCard', {
  footerText: types.string,
  percentageCompleted: types.number,
  title: types.string,
})
const AchievementCardThree = types.model('AchievementCard', {
  footerText: types.string,
  percentageCompleted: types.number,
  title: types.string,
})

const Achievement = types.model('Achievement', {
  achievementCardOne: AchievementCardOne,
  achievementCardTwo: AchievementCardTwo,
  achievementCardThree: AchievementCardThree,
  unlockCardValue: types.number,
})

export default Achievement
