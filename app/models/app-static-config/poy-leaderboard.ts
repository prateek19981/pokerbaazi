export const poyLeaderboardConfig = {
  headerImageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/header-bg.webp',
  headerImageRatio: 0.7722222,
  headerBgColor: '#041B67',
  screenTitle: 'Player of the Year 2025',
  navigationButtonText: 'POY Leaderboard',
  entryPoints: {
    title: 'POY Leaderboard',
    rankTitle: 'Rank',
    pointTitle: 'POY Points: ',
    viewCta: 'View Details ',
    noRankTitle: 'Player of the year 2025',
    noRankMessage: 'Play 1 tournament to get ranked'
  },
  mainScreen: {
    headerImageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/header-bg.webp',
    headerImageRatio: 0.7722222,
    headerBgColor: '#041B67',
    screenTitle: 'Player of the Year 2025'
  },
  userListScreen: {
    screenTitle: 'POY Leaderboard',
    tableRankTitle: 'Rank',
    tablePrizeTitle: 'Prize',
    tablePointsTitle: 'POY Points',
    noRankBadgeMessage: 'Play 1 tournament to get ranked',
    tieCaseBadgeMessage: 'You have a tie with __PLAYERS__',
    tieCaseInfoTitle: 'Tie Breaker Rule',
    tieCaseInfoMessage:
      'In case the POY Points are same, the rank will be decided on the weightage given to the 7 factors in the following order: ROI > ITM>Tournaments Played > Total Winning > Final Tables > 1st Rank > Biggest Score.',
    prizeInfoTitle: 'Prize',
    prizeInfoMessage:
      'Players who rank in the top 100 of POY Leaderboard at the end of the calendar year (31st Dec 2025) win cash prizes and packages to some of the biggest global poker tournaments. \n*Terms & Conditions apply'
  },
  endInTitle: 'Ends on:',
  startsInTitle: 'Leaderboard starts in',
  noRankGeneratedTitle: 'Leaderboard is Live now',
  noRankGeneratedMessage: 'No Ranking generated till now. \nPlease try again later',
  preCase: {
    sectionsOrder: ['WHAT_IS_POY', 'HOW_POINT_CALCULATED', 'POY_USERS_LIST', 'FOR_MORE_UPDATES', 'FAQ', 'TERM_AND_CONDITIONS'],
    sessionsToShowWidgetOnTop: 3,
    startDate: '2025-01-01 00:00:00',
    endsDate: '2025-12-31 23:59:59'
  },
  duringCase: {
    sectionsOrder: [
      'MY_PERFORMANCE',
      'TOURNAMENT_PLAYED',
      'POY_USERS_LIST',
      'HIGHLIGHTS',
      'WHAT_IS_POY',
      'HOW_POINT_CALCULATED',
      'FOR_MORE_UPDATES',
      'FAQ',
      'TERM_AND_CONDITIONS'
    ]
  },
  sections: {
    MY_PERFORMANCE: {
      title: 'My Performance',
      subTitle: '3-Day Comparison',
      subHelpTitle: '(Updates every day at 7AM)',
      pointsChange: {
        up: 'Points Gained',
        down: 'Points Lost',
        no: 'Points Update'
      },
      rankChange: {
        up: 'Rank Up',
        down: 'Rank Down',
        no: 'Rank Update'
      },
      gameStatsTitle: 'My Tournament Stats 2025',
      gameStatsDesc: 'Scores are relative to other users, shown on a scale of 1000, based on this year’s tournaments',
      pointsOrder: ['itm', 'roi', 'tournamentsPlay', 'winnings', 'finalTable', '1stRank', 'biggestScore']
    },
    TOURNAMENT_PLAYED: {
      title: 'Tournaments Played This Year',
      tournamentRequired: 120,
      timesToShow120tournamentAnimation: 2,
      unlockPoints: '50',
      unlockPointsTitle: 'POY Points',
      message1: 'Play 120 tournaments &',
      message2: 'unlock 50 bonus POY Points',
      completeMessage1: 'Congratulations!',
      completeMessage2: ' You have unlocked 50 bonus POY Points.'
    },
    POY_USERS_LIST: {},
    HIGHLIGHTS: {
      title: 'Last Week’s Highlights'
    },
    WHAT_IS_POY: {
      title: 'What is Player of the Year 2025?',
      subtitle:
        'The Player of the Year (POY) 2025 is a leaderboard that tracks and ranks the top tournament players over the course of a calendar year based on their POY Points.',
      isVideoVisible: true,
      videoImageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/video-thumb.webp',
      videoImageRatio: 0.5609756097560976,
      sectionRedirection: {
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://www.youtube.com/embed/nGVNG5IkYss',
          browserRedirection: 'internal',
          showHeader: true,
          headerColor: '#1f6b48',
          browserHeaderName: 'What is Player of the Year 2025?'
        }
      }
    },
    HOW_POINT_CALCULATED: {
      title: 'How are POY Points calculated?',
      subTitleText: [
        'The POY Points are calculated (out of 1000) by comparing the player\'s performance with others across 7 factors, each assigned a specific weightage and given a percentile score.',
        'The POY Points of a player is generated as soon as they finish playing their first tournament of the year and includes all tournaments played during the calendar year.',
        'The 7 factors and their weightage are as below: (considered as percentile for calculation)'
      ],
      points: [
        {
          key: 'roi',
          title: 'ROI',
          subTitle: '(Return on Investment)',
          description: 'Your total profits/your buy-ins in this calendar year, then multiplied with log value of your average buy-in.',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/skill-score-1.webp',
          weight: 35
        },
        {
          key: 'itm',
          title: 'ITM',
          subTitle: '(In the Money)',
          description: 'How often you finish in a prize-winning position in this calendar year.',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/skill-score-2.webp',
          weight: 35
        },
        {
          key: 'tournamentsPlay',
          title: 'Tournaments Played',
          subTitle: '',
          description:
            'Number of tournaments played in this calendar year. The POY Points will be generated as soon as you finish your first tournament of the year.',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/skill-score-3.webp',
          weight: 10
        },
        {
          key: 'winnings',
          title: 'Winnings',
          subTitle: '',
          description: 'The total amount you\'ve won in tournaments in this calendar year',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/skill-score-4.webp',
          weight: 10
        },
        {
          key: 'finalTable',
          title: 'Final Tables',
          subTitle: '',
          description:
            'Number of times you made it to the final table in this calendar year, multiplied by the square root of the number of participants in each of those tournaments',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/skill-score-5.webp',
          weight: 5
        },
        {
          key: '1stRank',
          title: '1st Rank',
          subTitle: '',
          description:
            'Number of times you secured a first-place finish in this calendar year, multiplied by the square root of the number of participants in each of those tournaments',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/skill-score-6.webp',
          weight: 2.5
        },
        {
          key: 'biggestScore',
          title: 'Biggest Score',
          subTitle: '',
          description: 'Your highest win from a single tournament in this calendar year',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/skill-score-7.webp',
          weight: 2.5
        }
      ]
    },
    FOR_MORE_UPDATES: {
      bgImageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/instagram-bg.webp',
      title: 'For More Updates',
      list: [
        {
          title: 'For more updates',
          subTile: 'Follow Us on Instagram',
          icon: 'poy_leaderboard_instagram',
          iconImageUri: 'https://mobile.alphabetabox.com/config/assets/poy-leaderboard/instagram.webp',
          bgColor: '#FDF0F9',
          sectionRedirection: {
            redirectionType: 'WEBLINK',
            redirectionParams: {
              redirectionUrl: 'https://www.instagram.com/poker_baazi',
              browserRedirection: 'external'
            }
          }
        }
      ]
    },
    FAQ: {
      list: [
        {
          id: 1,
          title: 'What does the Player of the Year Win?',
          content:
            'Top 100 players on the POY Leaderboard will be rewarded with cash prizes and packages to some of the biggest global poker tournaments'
        },
        {
          id: 2,
          title: 'How to increase POY Points?',
          content: 'Play and win tournaments consistently over the year to increase your POY Points.'
        },
        {
          id: 3,
          title: 'What happens if you have good POY Points?',
          content: 'If you have good POY Points, you will move up the rank in the POY Leaderboard and the top 100 players win rewards.'
        },
        {
          id: 4,
          title: 'Can I compare my POY Points with another player?',
          content:
            'Yes, you can. Simply click on the player\'s avatar at the game table to view and compare their POY points, which will be displayed right below their avatar.'
        },
        {
          id: 5,
          title: 'What is the capping on POY Points?',
          content:
            'On a scale of 1000, a player can get anywhere between 0-999 POY Points depending upon their performance on the 7 factors.'
        },
        {
          id: 6,
          title: 'What is the Tournaments Played Counter?',
          content:
            'The Tournaments Played Counter displays the number of tournaments you’ve played in a calendar year with bonus points that unlock after you have played more than 120 tournaments.'
        },
        {
          id: 7,
          title: 'What happens after I have played 120 tournaments?',
          content:
            'In this scenario, the player gets a bonus of 50 points added to their current POY Points, which helps them move up their rank on the POY Leaderboard.'
        },
        {
          id: 8,
          title: 'Can 2 players have the same POY Points and rank?',
          content:
            'Yes, 2 players can have the same POY Points but not the same rank. In case the POY Points are same, the rank is decided on the weightage given to the 7 factors in the following order: ROI > ITM>Tournaments Played > Total Winning > Final Tables > 1st Rank > Biggest Score.'
        }
      ]
    },
    TERM_AND_CONDITIONS: {
      title: 'POY 2025:',
      title2: 'Terms & Conditions',
      sectionRedirection: {
        redirectionType: 'WEBLINK',
        redirectionParams: {
          redirectionUrl: 'https://msite.pokerbaazi.com/tncpoy',
          browserRedirection: 'internal',
          showHeader: true,
          headerColor: '#041B67',
          browserHeaderName: 'Term & conditions'
        }
      }
    }
  },
  homeModalShownDates: [1, 16],
  homeModalValidDays: 7,
  homeScreenModal: {
    header: 'Current POY Standings',
    subHeader: 'Based on last 15 days',
    itmTitle: 'ITM (In the Money) Now',
    motivationalMessage: {
      rankUp: {
        header: 'Great job! You are swiftly moving up the POY Leaderboard',
        message: 'Continue playing tournaments to keep your rank moving upwards'
      },
      rankDown: {
        header: 'Don\'t Worry! You can still climb up the POY Leaderboard.',
        message: 'Continue playing tournaments to keep your rank moving upwards'
      },
      rankUpItm: {
        message: 'Congratulations! You’ve just moved ITM. Maintain your rank to get rewarded on 31st Dec 2025.'
      },
      rankDownItm: {
        message: 'Don’t Worry! Play more tournaments to boost your POY rank!'
      },
      rankNoChange: {
        message:
          'Your rank remains unchanged in 15 days. Increase chances of moving up the ranks by playing more tournaments consistently over the year.'
      },
      rankFirst: {
        message: 'Congratulations! You\'re on top of the POY Leaderboard. Hold your rank to win big!'
      }
    }
  },
  homeTileMessage: {
    first: {
      top: 'Congratulations!',
      bottom: 'You’re on top of the POY Leaderboard'
    },
    second: {
      top: 'Well Done!',
      bottom: 'You’re holding Rank 2'
    },
    third: {
      top: 'Kudos',
      bottom: 'You’re into the top 3'
    },
    itm: {
      top: 'Play more',
      bottom: 'Rank up & win more!'
    },
    default: {
      top: 'Reach the top 100',
      bottom: 'By playing & winning more tournaments'
    }
  }
}
