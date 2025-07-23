export const pokerTableSpecificationsV2 = {
  specifications: [
    {
      key: 'table_feature_ANTI_BANKING',
      title: 'Anti-Banking',
      icon: 'game_feature_icon_anti_banking',
      iconHeight: 12,
      iconWidth: 12,
      content:
        'If you leave the seat and buy-in again within the anti-banking time of this table, you will have to re-buy with the same stack as was at the time of leaving seat.',
      status: 'Inactive',
      extraInfo: {
        TIME: {
          key: 'Time',
          value: ''
        }
      }
    },
    {
      key: 'table_feature_CHIPS_OFFLOAD',
      title: 'Chips Offload',
      icon: 'game_feature_icon_offload',
      iconHeight: 12,
      iconWidth: 12,
      content: 'Chip Offload lets you instantly transfer a certain amount of your chips to your wallet without leaving the table.',
      status: 'Inactive',
      extraInfo: {
        WINNINGS_TRANSFER_LIMIT: {
          key: 'Winnings Transfer Limit',
          value: ''
        }
      },
      knowMore: {
        key: 'chipsOffload'
      }
    },
    {
      key: 'table_feature_SPLASH',
      title: 'Splash',
      icon: 'game_feature_icon_splash',
      iconHeight: 12,
      iconWidth: 12,
      content: 'Splash the pot feature drops money directly onto your cash game tables randomly in real time.',
      status: 'Inactive',
      extraInfo: null,
      knowMore: {
        key: 'splashThePot'
      }
    },
    {
      key: 'table_feature_RUN_IT_MULTIPLE_TIMES',
      title: 'Run It Multiple Times',
      icon: 'rit_interactive',
      iconHeight: 12,
      iconWidth: 12,
      contents: [
        {
          description: 'When two players are all-in before the river, the remaining community cards can be dealt in the following ways:'
        },
        {
          header: 'Once',
          description: 'One board is dealt, the winner takes the whole pot.'
        },
        {
          header: 'Twice',
          description: 'Two boards are dealt, with each half of the pot going to the winner of each board.'
        },
        {
          header: 'Twice⁺¹',
          description: 'A third board is dealt only if one player wins the main pot after the first two boards.'
        },
        {
          description: 'By default, the board will run once.'
        },
      ],
      status: 'Inactive',
      extraInfo: {
        TABLE_TYPE: {
          key: 'Table Type',
          value: ''
        }
      },
      knowMore: {
        key: 'runItMultipleTimes'
      }
    },
    {
      key: 'table_feature_EV_CASHOUT',
      title: 'EV Cashout',
      icon: 'ev_cashout',
      iconHeight: 12,
      iconWidth: 12,
      content: 'EV Cashout is your assurance for your share of the pot and gives you complete control in all-in situations',
      status: 'Inactive',
      extraInfo: null,
      knowMore: {
        key: 'evCashout'
      }
    },
    {
      key: 'table_feature_STRADDLE',
      title: 'Straddle',
      icon: 'game_feature_icon_straddle',
      iconHeight: 12,
      iconWidth: 12,
      content:
        'Straddle bet in is a voluntary blind bet that is placed by a player before the hole cards are dealt and is twice the big blind.',
      status: 'Inactive',
      extraInfo: null
    },
    {
      key: 'table_feature_ANONYMOUS',
      title: 'Anonymous',
      icon: 'game_feature_icon_anonymous',
      iconHeight: 12,
      iconWidth: 12,
      content: 'Anonymous tables are ones which hide player identities, preventing tracking of player\'s stats.',
      status: 'Inactive',
      extraInfo: null
    },
    {
      key: 'table_feature_BOMB_POT',
      title: 'Bomb Pot',
      icon: 'game_feature_icon_bomb_pot',
      iconHeight: 12,
      iconWidth: 12,
      contents: [
        {
          header: 'Bomb Pot',
          description:
            'In a bomb pot, all players post a mandatory ante to create the initial pot, and action begins at the flop. Players can choose tables with bomb pot every hand or randomised bomb pots.'
        },
        {
          header: 'Double Board',
          description:
            'In a bomb pot, two boards are dealt simultaneously, and players must use their hole cards to play on both boards at the same time.'
        }
      ],
      status: 'Inactive',
      extraInfo: {
        BOMB_POT_FREQUENCY: {
          key: 'Bomb Pot Frequency',
          value: ''
        },
        BOMB_POT_ANTE: {
          key: 'Bomb Pot Ante',
          value: ''
        }
      },
      knowMore: {
        key: 'bombPotDoubleBoard'
      }
    }
  ]
}
