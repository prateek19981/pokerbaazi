export const gameTableConfig = {
  showStraddleInMenu: true,
  showWinnerPopups: true,
  winningBestHandRank: {
    "1": 4,
    "2": 3,
    "17": 3,
    "18": 3,
    "20": 3,
    "21": 3
  },
  minimumWinningsInBB: {
    "1": 150,
    "2": 200,
    "17": 200,
    "18": 200,
    "20": 200,
    "21": 200
  },
  // TODO: this function holds the relevant details of each hand;
  // at later stage, we need to ask the Server to keep the strings same all across
  handDetails: {
    'high_card': {
      rank: 10,
      message: "Here is a combination that's making you high if not more!"
    },
    'one_pair': {
      rank: 9,
      message: "Here is a combination that's making you one special if not more!"
    },
    'two_pair': {
      rank: 8,
      message: "Here is a combination that's making you too special if not more!"
    },
    'three_of_a_kind': {
      rank: 7,
      message: "Here is a combination that's making you three times special if not more!"
    },
    'straight': {
      rank: 6,
      message: "Here is a combination that's making you straight if not more!"
    },
    'flush': {
      rank: 5,
      message: "Here is a combination that's making you blush if not more!"
    },
    'full_house': {
      rank: 4,
      message: "Here is a combination that's making you full if not more!"
    },
    'four_of_a_kind': {
      rank: 3,
      message: "Here is a combination that's making you four times special if not more!"
    },
    'straight_flush': {
      rank: 2,
      message: "Like a shooting star, this is a rare sight straight from the poker gods!"
    },
    'royal_flush': {
      rank: 1,
      message: "You just made a Royal entry to the Poker Hall of Fame!"
    },
  },
  winnerPopupSharingMessages: {
    'big_hand_strength': 'Hi! I just hit a __HAND_STRENGTH__ on PokerBaazi in a pot of __POT_SIZE__. You too can have great fun using your skills by playing poker on PokerBaazi!\nGive it a try using my link __DOWNLOAD_LINK__',
    'big_pot': 'Hi! I just won a huge pot of __POT_SIZE__ on PokerBaazi at __STAKE__GAME_TYPE__. You too can have great fun using your skills by playing poker on PokerBaazi!\nGive it a try using my link __DOWNLOAD_LINK__',
    'mega_splash': 'I just hit a \'Mega Splash\' on PokerBaazi! Check out the winning hand action in this video. 🔥 Join PokerBaazi now for an exhilarating poker experience. __DOWNLOAD_LINK__'
  },
  // Tournament Winner Popups config
  showTournamentWinnerPopups: true,
  tournamentPrizePools: {
    'regular_tournament': 50,
    'freeroll': 15,
  },
  preflopExtraTimerMaxCount: 5,
  preflopExtraTimerMaxSheetCount: 3,
  preflopExtraTimerEnabled: true,
  chipsOffloadEnabled: true,
  notesConfig: {
    notesAPIenabled: {
      'Ring': false,
      'Tournament': false,
      'Allinfold': false,
      'Zoom': false
    }
  },
  splashThePotConfigs: {
    isSplashEnabled: true,
    splashThePotMaxInfoSheetCount: 3,
  },
  chipsOffloadConfig: {
    bottomSheetHeader: 'Offload Chips',
    bottomSheetDesc: 'Enjoy an uninterrupted cash game experience! You can now transfer your chips to your wallet when your stack exceeds __TRANSFER_LIMIT__BB without having to leave table.',
    bottomSheetNote: '• Your final withdrawable balance will be updated once you leave the table\n• Offloading chips to wallet are subjected to your current table stakes',
    transferWinningsHeader: 'What is offload chips?',
    transferWinningsInfo1: 'If your stack goes above',
    transferWinningsInfo2: ', you can transfer the extra winnings to your wallet without having to leave seat'
  },
  equityConfig: {
    ngeOutsEnabled: true,
    ogeOutsEnabled: false,
    outsTooltipCount: 2,
  }
}
