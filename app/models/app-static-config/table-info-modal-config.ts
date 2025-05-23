export const tableInfoModalConfig = {
  enabledModals: [
    'evCashout'
  ],
  evCashout: {
    description: [
      {
        image: 'icon_ev_cashout',
        imageWidth: 50,
        imageHeight: 50,
        text: 'EV Cashout lets you lock in your fair share of the pot when you go all-in anytime before the river.'
      },
      {
        image: 'icon_ev_equity',
        imageWidth: 50,
        imageHeight: 54,
        text: 'Your share is based on your current equity in the hand. By accepting EV option, you secure the offered amount irrespective of the outcome of the hand.'
      },
      {
        image: 'icon_ev_actions',
        imageWidth: 50,
        imageHeight: 60,
        text: 'Once players are all-in before the river, they will see the EV Cashout option. Players can see the pot they are involved in and the amount they will cashout if they choose to accept. '
      }
    ],
    header: 'EV CASHOUT',
    note: 'Note: Once you avail the EV CASHOUT option, you will forfeit the hand eg if player has 62% equity in a 30k pot, he can cashout 18k instantly, independent of the hand outcome.',
    imageWidth: 50,
    imageHeight: 50,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  runItMultipleTimes: {
    description: [
      {
        image: 'rit_interactive',
        text: 'When two players go all-in, they can mutually decide how many times the remaining community cards are dealt:'
      },
      {
        header: 'Run It Once',
        text: 'One board is dealt, and the winner takes the whole pot.'
      },
      {
        header: 'Run It Twice',
        text: 'Two boards are dealt, with each half of the pot going to the winner of each board.'
      },
      {
        header: 'Run It Twice⁺¹',
        text: 'A third board is dealt only if one player wins the main pot after the first two boards.'
      }
    ],
    header: 'Run It Multiple Times',
    note: 'For double boards, interactive RIT options will not be available to players',
    imageWidth: 48,
    imageHeight: 48,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      },
      {
        key: 'configure',
        label: 'Configure Preferences'
      }
    ]
  },
  interactiveRit: {
    description: [
      {
        image: 'rit_plus_one',
        text: 'On twice⁺¹ tables, when players go all-in, the remaining community cards are dealt twice.'
      },
      {
        text: 'If one player wins the main pot in both the runs, a third set of remaining community cards are dealt and the entire pot will be split accordingly.'
      }
    ],
    header: 'Introducing Run It Twice⁺¹ tables',
    note: 'For double boards, twice⁺¹ option will not be available to players.',
    imageWidth: 48,
    imageHeight: 48,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  runItTwice: {
    description: [
      {
        image: 'rit',
        text: 'On Run It Twice tables, when players go all-in, the remaining community cards are dealt twice.'
      },
      {
        text: 'Two boards are dealt, with each half of the pot going to the winner of each board.'
      }
    ],
    header: 'Introducing Run It Twice Tables',
    note: 'For double boards, RIT option will not be available to players.',
    imageWidth: 48,
    imageHeight: 48,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  bombPotDoubleBoard: {
    description: [
      {
        image: 'bomb_pot_bomb_icon',
        header: 'Bomb Pot',
        text: 'In a bomb pot, all players post a mandatory ante to create the initial pot, and action begins at the flop.'
      },
      {
        header: 'Double Board',
        text: 'In a bomb pot, two boards are dealt simultaneously, and players must use their hole cards to play on both boards at the same time.'
      }
    ],
    header: 'Bomb Pot & Double Board',
    note: 'For double boards, run it twice option is not available for players.',
    imageWidth: 40,
    imageHeight: 40,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  chipsOffload: {
    description: [
      {
        image: 'image_transfer_winnings',
        text: 'Enjoy an uninterrupted cash game experience! You can now transfer your chips to your wallet when your stack exceeds __TRANSFER_LIMIT__BB without having to leave table.'
      }
    ],
    header: 'Offload Chips',
    note: '• Your final withdrawable balance will be updated once you leave the table\\n• Offloading chips to wallet are subjected to your current table stakes',
    transferWinningsHeader: 'What is offload chips?',
    transferWinningsInfo1: 'If your stack goes above',
    transferWinningsInfo2: ', you can transfer the extra winnings to your wallet without having to leave seat',
    isMultipleNotes: true,
    imageRatio: 1,
    imageWidth: 35,
    imageHeight: 35,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  splashThePot: {
    description: [
      {
        image: 'image_splash_the_pot_rule_1',
        text: 'Splash the Pot is a unique game feature that drops money directly onto your cash game table!'
      },
      {
        image: 'image_splash_the_pot_rule_2',
        text: 'Random hands across all Cash Games stakes are selected and the Pots are boosted at the start of the hand with real money, in real-time! Splashes can go up to a whopping 1000BB.'
      }
    ],
    header: 'Introducing Splash the Pot',
    note: 'Hands to be ‘Splashed’ and the splash rewards are selected using our Random Number Generator (RNG).',
    imageWidth: 60,
    imageHeight: 71.2,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  splashThePotV2: {
    description: [
      {
        image: 'image_splash_the_pot_v2_rule_1',
        text: 'Splash is a unique game feature that drops money directly onto your cash game table in random hands!'
      },
      {
        image: 'image_splash_the_pot_v2_rule_2',
        text: 'Pots are boosted as an ante with real money, in real-time! Splashes can range from 5BB to a whopping 1000BB. Now, __SHARED_PERCENTAGE__% of the amount will be divided amongst all seated players before the action starts!. Players will be competing for rest of __REMAINING__%.'
      }
    ],
    header: 'Introducing Splash 2.0',
    note: 'Hands to be ‘Splashed’ and the splash rewards are selected using our Random Number Generator (RNG).',
    imageWidth: 60,
    imageHeight: 71.2,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  timeBank: {
    header: 'Experience improved gaming session with faster pre-flop decisions',
    description: [
      {
        image: 'image_time_bank_rule_1',
        text: ''
      },
      {
        image: 'image_time_bank_rule_2',
        text: ''
      }
    ],
    note: 'Post flop extra time will be auto-applied after your turn time',
    noteContainerStyle: { marginTop: -16 },
    imageWidth: 60,
    imageHeight: 71.2,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  superHoldem: {
    header: 'Super Hold’em Rules',
    description: [
      {
        image: 'image_super_rule_1',
        text: 'You will be dealt 3 hole cards to start with'
      },
      {
        image: 'image_super_rule_2',
        text: 'In addition to the 5 community cards, players have to use at least 1 or up-to 3 hole cards to make their best 5 card combination'
      }
    ],
    note: 'Similar to Texas Hold’em, Super Hold’em follows the same rules of wagering and hand rankings',
    imageWidth: 100,
    imageHeight: 70,
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      }
    ]
  },
  aof: {
    header: 'All-In Or Fold Rules',
    description: [
      {
        image: 'image_aof_rule_1',
        text: 'Your chip-stack will ‘RESET’ to the initial buy-in of the table before the start of every hand'
      },
      {
        image: 'image_aof_rule_2',
        text: 'If its less, we will automatically top it up from your cash balance'
      },
      {
        image: 'image_aof_rule_3',
        text: 'If its more, extra chips will be automatically credited to your cash balance'
      },
      {
        image: 'image_aof_rule_4',
        text: 'If you want to manually offload some chips then go to \'Offload Chips\' option in the menu'
      }
    ],
    imageRatio: 3,
    imageWidth: 48,
    imageHeight: 48,
    headerBackground: 'image_aof_header_bg',
    buttons: [
      {
        key: 'understood',
        label: 'Understood'
      },
      {
        key: 'configure',
        label: 'Configure',
        customStyle: {
          backgroundColor: '#1A1E2C'
        }
      }
    ]
  }
}
