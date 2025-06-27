import { Device } from '@baazi-games/rn-utils-device'

export const lobbyDrawerConfig = Device.isFull
  ? {
    sections: [
      {
        key: 'HEADER'
      },
      {
        key: 'MENU_ITEMS',
        items: [
          {
            key: 'cashier',
            icon: 'icon-line-wallet',
            label: 'Wallet',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'Cashier' }
          },
          {
            key: 'hand-history',
            icon: 'icon-line-game-history',
            label: 'Game History',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'DrawerHandHistory' }
          },
          {
            key: 'lobby-my-career',
            icon: 'icon-line-career',
            label: 'My Career',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'DrawerMyCareer' }
          },
          {
            key: 'pokershots',
            icon: 'icon-line-pokershots',
            label: 'Pokershots 2.0',
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'PokerShots',
              extraParams: {
                showBackButton: true
              }
            },
            showNewTag: true
          },
          {
            key: 'psl',
            icon: 'psl-icon',
            label: 'Poker Sports League',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'PSL' },
            showNewTag: false
          },
          {
            key: 'money-maker',
            icon: 'icon-line-moneymaker',
            label: 'The MoneyMaker',
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'MoneyMaker',
              extraParams: {
                showBackButton: true
              }
            }
          },
          {
            key: 'my-tickets',
            icon: 'icon-line-ticket',
            label: 'My Tickets',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'DrawerMyTickets' }
          },
          {
            key: 'deposit-offers',
            icon: 'icon-line-offers',
            label: 'Deposit Offers',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'CashierOffers' }
          },
          {
            key: 'cash-leaderboards',
            icon: 'icon-line-leaderboard',
            label: 'Cash Leaderboards',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'Leaderboards' }
          },
          {
            key: 'splash-winners',
            icon: 'icon-line-splash',
            label: 'Splash Winners',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'SplashHandSection' }
          },
          {
            key: 'tournament-leaderboards',
            icon: 'icon-line-trophy',
            label: 'Tournament Leaderboards',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'TournamentLeaderboard', redirectionParams: { extraParams: { listType: 'TournamentLeaderboard' } } },
            disabled: true
          },
          {
            key: 'winners',
            icon: 'icon-line-winners',
            label: 'Winners',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'DrawerWinners' }
          },
          {
            key: 'raf',
            icon: 'icon-line-refer-a-friend',
            label: 'Refer a Friend',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'ReferralStack' }
          },
          {
            key: 'task-reward',
            icon: 'icon-line-task-reward',
            label: 'Task Reward',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'Missions' }
          },
          {
            key: 'bad-beat-counter',
            icon: 'icon-line-bbc',
            label: 'Bad Beat Counter',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'BadBeatCounter' }
          },
          {
            key: 'team-pro',
            icon: 'icon-line-team-pro',
            label: 'PokerBaazi Team Pro',
            redirectionType: 'WEBLINK',
            redirectionParams: { redirectionUrl: 'https://www.pokerbaazi.com/teampro?type=app', browserHeaderName: 'Team Pro', showHeader: true, browserRedirection: 'internal' }
          },
          {
            key: 'ev-cashout',
            icon: 'icon-line-ev',
            label: 'EV Cashout',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'MSite', extraParams: { mSiteFileName: 'ev-cashout-new-user-m-site.json', showEV: true  } },
            disabled: true
          },
          {
            key: 'nps-daily-winners',
            icon: 'icon-line-nps',
            label: 'NPS Daily Winners',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'NPSDailyWinners' },
            disabled: true
          },
          {
            key: 'ipm-daily-winners',
            icon: 'ipm-winners',
            label: 'IPM Winners',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'TournamentWinners' },
            disabled: true
          },
          {
            key: 'goat-daily-winners',
            icon: 'icon-line-goat',
            label: 'G.O.A.T. Winners',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'GoatWinners' },
            disabled: true
          },
          {
            key: 'nps',
            icon: 'icon-line-nps',
            label: 'National Poker Series 2025',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'Winners' },
            disabled: true
          },
          {
            key: 'certificate',
            icon: 'certificate',
            label: 'RNG Certificate',
            redirectionType: 'WEBLINK',
            redirectionParams: { redirectionUrl: 'https://www.pokerbaazi.com/rngcertification?type=app', browserHeaderName: 'RNG Certificate', showHeader: true, browserRedirection: 'internal' },
            disabled: true
          },
          {
            key: 'fair-play',
            icon: 'fair-play',
            label: 'Baazi Fair Play',
            redirectionType: 'WEBLINK',
            redirectionParams: { redirectionUrl: 'https://msite.pokerbaazi.com/fairplay', browserHeaderName: 'Baazi Fair Play', showHeader: false, browserRedirection: 'internal' },
            disabled: true
          },
          {
            key: 'logout',
            icon: 'icon-line-logout',
            label: 'Logout',
            redirectionType: 'LOGOUT',
            redirectionParams: { redirectionUrl: 'Cashier' }
          }
        ]
      },
      {
        key: 'FOOTER',
        items: [
          { key: 'divider' },
          { key: 'social-media' },
          { key: 'divider' },
          { key: 'app-info', showSupport: true, showAppInfo: true }
        ]
      }
    ]
  }
  : {
    sections: [
      {
        key: 'HEADER'
      },
      {
        key: 'MENU_ITEMS',
        items: [
          {
            key: 'how-to-play',
            label: 'How To Play Poker',
            icon: 'table-hands',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'TutorialStartScreen' }
          },
          {
            key: 'terms-of-use',
            label: 'Terms of Use',
            icon: 'more-terms',
            redirectionType: 'WEBLINK',
            redirectionParams: { redirectionUrl: 'https://www.pokerbaazi.com/terms-of-use?type=app', browserHeaderName: 'Terms of Use', showHeader: false, browserRedirection: 'internal' }
          },
          {
            key: 'awards-and-trophies',
            icon: 'leader-boards',
            label: 'Awards and trophy',
            redirectionType: 'SCREEN',
            redirectionParams: { redirectionUrl: 'TrophyAndCabinet' }
          },
          {
            key: 'logout',
            icon: 'table-drawer-exit',
            label: 'Logout',
            redirectionType: 'LOGOUT',
            redirectionParams: { redirectionUrl: 'Cashier' }
          }
        ]
      },
      {
        key: 'FOOTER'
      }
    ]
  }
