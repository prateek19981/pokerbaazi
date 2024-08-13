export const gameTableConfig = {
  showStraddleInMenu: true,
  showWinnerPopups: true,
  winningBestHandRank: {
    '1': 4,
    '2': 3,
    '17': 3,
    '18': 3,
    '20': 3,
    '21': 3
  },
  minimumWinningsInBB: {
    '1': 150,
    '17': 200,
    '18': 200,
    '2': 200,
    '20': 200,
    '21': 200
  },
  // TODO: this function holds the relevant details of each hand;
  // at later stage, we need to ask the Server to keep the strings same all across
  handDetails: {
    'high_card': {
      message: 'Here is a combination that\'s making you high if not more!',
      rank: 10
    },
    'one_pair': {
      message: 'Here is a combination that\'s making you one special if not more!',
      rank: 9
    },
    'two_pair': {
      message: 'Here is a combination that\'s making you too special if not more!',
      rank: 8
    },
    'three_of_a_kind': {
      message: 'Here is a combination that\'s making you three times special if not more!',
      rank: 7
    },
    'straight': {
      message: 'Here is a combination that\'s making you straight if not more!',
      rank: 6
    },
    'flush': {
      message: 'Here is a combination that\'s making you blush if not more!',
      rank: 5
    },
    'full_house': {
      message: 'Your hand just got full with a trio and a pair, leaving no room for despair!',
      rank: 4
    },
    'four_of_a_kind': {
      message: 'Here is a combination that\'s making you four times special if not more!',
      rank: 3
    },
    'straight_flush': {
      message: 'Like a shooting star, this is a flush straight from the poker gods!',
      rank: 2
    },
    'royal_flush': {
      message: 'You just made a Royal entry to the Poker Hall of Fame!',
      rank: 1
    }
  },
  winnerPopupSharingMessages: {
    'big_hand_strength':
      'Hi! I just hit a __HAND_STRENGTH__ on PokerBaazi in a pot of __POT_SIZE__. You too can have great fun using your skills by playing poker on PokerBaazi!\nGive it a try using my link __DOWNLOAD_LINK__',
    'big_pot':
      'Hi! I just won a huge pot of __POT_SIZE__ on PokerBaazi at __STAKE__GAME_TYPE__. You too can have great fun using your skills by playing poker on PokerBaazi!\nGive it a try using my link __DOWNLOAD_LINK__'
  },
  // Tournament Winner Popups config
  showTournamentWinnerPopups: true,
  tournamentPrizePools: {
    freeroll: 15,
    regular_tournament: 50
  },
  preflopExtraTimerMaxCount: 5,
  preflopExtraTimerMaxSheetCount: 0,
  preflopExtraTimerEnabled: true,
  chipsOffloadEnabled: true,
  notesConfig: {
    notesAPIenabled: {
      'Ring': true,
      'Tournament': true,
      'Allinfold': true,
      'Zoom': true
    }
  },
  chipsOffloadConfig: {
    bottomSheetDesc:
      'Enjoy an uninterrupted cash game experience! You can now transfer your chips to your wallet when your stack exceeds __TRANSFER_LIMIT__BB without having to leave table.',
    bottomSheetHeader: 'Offload Chips',
    bottomSheetNote:
      '• Your final withdrawable balance will be updated once you leave the table\n• Offloading chips to wallet are subjected to your current table stakes',
    transferWinningsHeader: 'What is offload chips?',
    transferWinningsInfo1: 'If your stack goes above',
    transferWinningsInfo2: ', you can transfer the extra winnings to your wallet without having to leave seat'
  },
  equityConfig: {
    ngeOutsEnabled: true,
    ogeOutsEnabled: false,
    outsTooltipCount: 2
  },
  splashThePotConfigs: {
    isSplashEnabled: true,
    splashThePotMaxInfoSheetCount: 3
  }
}
