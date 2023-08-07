import { LEADERBOARD_TABS } from "@constants"

export const leaderboardConfig = {
  homeBannerOrder: 2.5,
  showBannerOnHome: false,
  showBannerOnCashListing: true,
  key: "DAILY_WINNING",
  leaderboardCommissionDiscontinueTimestamp: 1685557800000,
  leaderboardDashboardList: [
    {
      name: LEADERBOARD_TABS.cashGames.name,
      label: 'Cash Games',
      description: 'Play & Earn Now!',
      image: 'https://mobile.alphabetabox.com/config/assets/leaderboard-dashboard/cash-games.png',
      redirectionType: 'SCREEN',
      redirectionParams: {
        redirectionUrl: 'CashLeaderboards',
        extraParams: {
          listType: LEADERBOARD_TABS.cashGames.name
        }
      },
      event: LEADERBOARD_TABS.cashGames.eventName
    },
    {
      name: LEADERBOARD_TABS.tournaments.name,
      label: 'Tournaments',
      description: 'Play & Earn Now!',
      image: 'https://mobile.alphabetabox.com/config/assets/leaderboard-dashboard/tournament.png',
      redirectionType: 'SCREEN',
      redirectionParams: {
        redirectionUrl: 'TournamentLeaderboard',
        extraParams: {
          listType: LEADERBOARD_TABS.tournaments.name
        }
      },
      event: LEADERBOARD_TABS.tournaments.eventName
    },
    {
      name: LEADERBOARD_TABS.myLeaderboards.name,
      label: 'My Leaderboards',
      description: 'Play & Earn Now!',
      image: 'https://mobile.alphabetabox.com/config/assets/leaderboard-dashboard/my-leaderboard.png',
      redirectionType: 'SCREEN',
      redirectionParams: {
        redirectionUrl: 'MyLeaderboards',
        extraParams: {
          listType: LEADERBOARD_TABS.myLeaderboards.name
        }
      },
      event: LEADERBOARD_TABS.myLeaderboards.eventName
    },
    {
      name: LEADERBOARD_TABS.myWinnings.name,
      label: 'Lifetime Winnings',
      description: 'View and Withdraw all LB prizes',
      image: 'https://mobile.alphabetabox.com/config/assets/leaderboard-dashboard/life-time-winnings.png',
      redirectionType: 'SCREEN',
      redirectionParams: {
        redirectionUrl: 'LeaderboardUserStats',
        extraParams: {
          listType: LEADERBOARD_TABS.myWinnings.name
        }
      },
      event: LEADERBOARD_TABS.myWinnings.eventName
    },
  ],
}
