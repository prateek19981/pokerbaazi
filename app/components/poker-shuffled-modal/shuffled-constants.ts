import { colors } from '@theme'

export const backgroundColorConfig = {
  blue: [
    { color: colors.palette.blueLight, opacity: '1', offset: '0' },
    { color: colors.palette.blueLight, opacity: '1', offset: '0.334' },
    { color: colors.palette.blueDark, opacity: '0.996', offset: '1' },
  ],
  purple: [
    { color: colors.palette.purpleLight, opacity: '1', offset: '0.334' },
    { color: colors.palette.purpleDark, opacity: '0.996', offset: '1' },
  ],
  chalk: [
    { color: colors.palette.chalkLight, opacity: '1', offset: '0' },
    { color: colors.palette.chalkLight, opacity: '1', offset: '0.288' },
    { color: colors.palette.chalkDark, opacity: '0.996', offset: '1' },
  ],
  orange: [
    { color: colors.palette.orangeLight, opacity: '0.996', offset: '0' },
    { color: colors.palette.orangeLight, opacity: '1', offset: '0.216' },
    { color: colors.palette.orangeDark, opacity: '0.996', offset: '1' },
  ],
  green: [
    { color: colors.palette.green026, opacity: '0.996', offset: '0' },
    { color: colors.palette.green026, opacity: '0.996', offset: '0' },
    { color: colors.palette.green004, opacity: '1', offset: '1' },
  ]
}

export const ANIMATION_DURATION = 20000
export const TITLE_PATTERN_DURATION = 300
export const SLIDING_SINGLE_BACKGROUND_TRANSLATION = 200
export const SLIDING_CHIPS_BACKGROUND_TRANSLATION = 50
export const SLIDING_DOUBLE_BACKGROUND_TRANSLATION = 100

export const TEXT_SEPRATOR = '&'
export const typeWritingText = {
  mostUsedEmoji: `It was also the ${TEXT_SEPRATOR}@POSITION most used${TEXT_SEPRATOR}\nemoji this year `,
  mostUsedThrowable: `It was thrown by ${TEXT_SEPRATOR}@PERCENTAGE%${TEXT_SEPRATOR} of the\nplayers this year`,
  rival: `@USERNAME ${TEXT_SEPRATOR}\nstole your wins`,
  favouriteOpponent: `You repeatedly beat\n${TEXT_SEPRATOR} @USERNAME ${TEXT_SEPRATOR}\n at the tables`,
  bestFriendDescription: `Table Buddies \n ${TEXT_SEPRATOR} @USERNAME \n ${TEXT_SEPRATOR} and you played a staggering\n ${TEXT_SEPRATOR} @NUMBER hands ${TEXT_SEPRATOR}together`,
  badgePlayerSlayer: `for winning ${TEXT_SEPRATOR}@PERCENTAGE%${TEXT_SEPRATOR} hands against\nyour opponent`,
  badgeGrinder: `for being in the ${TEXT_SEPRATOR}Top @PERCENTAGE% ${TEXT_SEPRATOR}\nof the committed clan`,
  badgeThreat: `for being in the ${TEXT_SEPRATOR}Top @PERCENTAGE% ${TEXT_SEPRATOR}of\nconsistent competitors`,
  badgeGlory: `for being in the ${TEXT_SEPRATOR}Top @PERCENTAGE% ${TEXT_SEPRATOR}of\nconsistent competitors`,
  badgeTitan: `for being in the ${TEXT_SEPRATOR}Top @PERCENTAGE%${TEXT_SEPRATOR} of\n skilled victorious players`,
  badgeDominator: `for dominating the rankings as\none of the${TEXT_SEPRATOR} Top 20% Podium finishers`,
  introSelf: `Going ${TEXT_SEPRATOR}all-in${TEXT_SEPRATOR} with your\n ${TEXT_SEPRATOR}highlights${TEXT_SEPRATOR} from this year`,
  introFriend: `A quick look at ${TEXT_SEPRATOR}how you vibed${TEXT_SEPRATOR} \nwith other players`,
  introTourney: `Jumping into your\n ${TEXT_SEPRATOR}tournament journey`,
  introExtras: `Finally, give it up for the\n${TEXT_SEPRATOR}heroes${TEXT_SEPRATOR} from your hood!`,
  introTopStates: `States${TEXT_SEPRATOR}\nthat went all-in`,
  royalFlushes: `Who would’ve thought a \n${TEXT_SEPRATOR}Royal Flush${TEXT_SEPRATOR} would be hit`,
  publicEmoji: `The Most Popular Game Face`,
  publicThrowable: `The Trending Throwable`,
  introLeaderboardsBefore: `Record-breaking Cash\n  Leaderboard Prizes worth`,
  introLeaderboardsAfter: `were given away `,
  introSingleBiggestWin: `Single biggest win in 2023`,
  statesMostTournament: `Most Tournaments Played in 2023`,
  statesTournamentPodium: `Most Tournament Podium\nFinishes in 2023`,
  statesLeaderboardWinnings: `Most Cash Leaderboard Winnings\n in 2023`,
  statesPotWinners: `Biggest Pot Winners in 2023`,
  statesMostTournamentCashed: `Most Tournament Cashes in 2023`,
  end: `Thank you for playing with us\nthis year,`,
  moneyDistributedTitle: `The year was much\nmore rewarding`,
  moneyDistributedSubTitle: `Total prize money\ndistributed was`,

}
export enum CARD_SUIT {
  HEART = 'HEART',
  CLUB = 'CLUB',
  SPADE = 'SPADE',
  DIAMOND = 'DIAMOND',
  DIAMOND_CHALK = 'DIAMOND_CHALK'
}
export enum DOUBLE_CARD_SUIT {
  CLUB_AND_HEART = 'CLUB_AND_HEART',
  DIAMOND_AND_SPADE = 'DIAMOND_AND_SPADE',
}
