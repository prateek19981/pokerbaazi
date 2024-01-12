import { LEADERBOARD_TABS } from '@constants'

export const leaderboardConfig = {
  homeBannerOrder: 2.5,
  showBannerOnHome: false,
  showBannerOnCashListing: true,
  key: 'DAILY_WINNING',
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
          listType: LEADERBOARD_TABS.cashGames.name,
        },
      },
      event: LEADERBOARD_TABS.cashGames.eventName,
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
          listType: LEADERBOARD_TABS.tournaments.name,
        },
      },
      event: LEADERBOARD_TABS.tournaments.eventName,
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
          listType: LEADERBOARD_TABS.myLeaderboards.name,
        },
      },
      event: LEADERBOARD_TABS.myLeaderboards.eventName,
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
          listType: LEADERBOARD_TABS.myWinnings.name,
        },
      },
      event: LEADERBOARD_TABS.myWinnings.eventName,
    },
  ],
  faq: [
    {
      id: 1,
      title: 'How can I begin my Poker journey with PokerBaazi?',
      content:
        'Start your journey on Pokerbaazi by learning Poker with free games like Practice games and Freerolls. Once you are comfortable with the game, you can start small with real Cash Games & 2SitNGo starting at just Rs5 - low investments (time and buy-in) and big winnings + learning.',
    },
    {
      id: 2,
      title: 'What are the different game formats that I can play?',
      content:
        'PokerBaazi offers 5 major poker formats:\n\n1) Practice Games - Play Practice Games with unlimited daily chips at zero investment and improve your poker skills.\n\n2) Cash Games - Cash Games are played with a minimum entry amount which is equivalent to real money value which means the chips you receive are equal to the money you buy-in for. Join cash games starting at just Rs5 buy-in on Pokerbaazi.\n\n3) Tournaments - A tournament requires each player to buy an entry ticket and then compete in a game of poker to win a portion of the total accumulated prize pool. Poker tournament officially ends once all the chips in play rest with one player, who is declared the winner. Starting stack which is equal for all players\n\n4) Freerolls - Freerolls are Free entry Tournaments designed to give you learnings plus winnings. Zero buy-ins and monthly prize pool of Rs25Lac.\n\n5) SitNGo - SitNGo is a quick tournament played with one player. Quick, snappy, one on one game of Poker for your breaks.',
    },
    {
      id: 3,
      title: 'Why choose PokerBaazi over others?',
      content:
        'Pokerbaazi is India’s biggest Poker Platform, by Poker Players for Poker Players. With 8 years of pioneering poker, various poker games ranging from free to real money games across all stakes, You can also play at private tables with your friends on PokerBaazi. Make the game entertaining with throwables & emojis and cash your winnings in an instant.',
    },
    {
      id: 4,
      title: 'What is the process of withdrawing my winnings?',
      content:
        'At PokerBaazi, the withdrawal procedure is so simple that you can ask for a withdrawal even when you are on the go. Here’s how you can go about the process:\n\n1) Click on ‘Cashier’ \n2) Select ‘Withdrawal’\n3) Follow the on-screen instructions\n4) Keep a note of the estimated time it would take for your funds to reach you\n5) This time may be more as quoted, because of reasons that are beyond our control\n6) You would receive an automated confirmation on your registered email ID about your preferred mode of payment, amount and the date of reimbursement',
    },
    {
      id: 5,
      title: 'How does Pokerbaazi ensure a fair gameplay?',
      content:
        'Pokerbaazi uses a Random Number Generator (RNG) software which is certified by Itech Labs, Australia. This software ensures that all players receive cards drawn at random from a well-shuffled deck and are dealt equitably and without bias by the system.',
    },
    {
      id: 6,
      title: 'How safe is it to deposit money on PokerBaazi?',
      content:
        'We are linked through a network of several high-speed online payment networks (UPI, Debit & Credit cards) for quick and easy money transfers. They are powered by bank-grade security and have the smartest security features around to keep your funds secure at all times.',
    },
    {
      id: 7,
      title: 'What details are required for completing my KYC?',
      content: 'We require only these documents for KYC:\n\n1) Aadhar card\n2) PAN card \n3) Bank account details',
    },
  ],
}
