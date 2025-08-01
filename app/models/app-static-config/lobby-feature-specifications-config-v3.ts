export const lobbyFeatureSpecificationsV3 = {
  specifications: [
    {
      key: 'lobby_feature_RUN_IT_MULTIPLE_TIMES',
      title: 'Run It Multiple Times',
      icon: 'rit_interactive',
      contents: [
        {
          header: 'Run It Multiple Times',
          description: 'When players are all-in before the river, the remaining community cards can be dealt in the following ways:'
        },
        {
          icon: 'run_it_once',
          header: 'Once',
          description: 'One board is dealt, the winner takes the whole pot.',
          isSubHeader: true
        },
        {
          icon: 'rit',
          header: 'Twice',
          description: 'Two boards are dealt, with each half of the pot going to the winner of each board.',
          isSubHeader: true
        },
        {
          icon: 'rit_plus_one',
          header: 'Twice⁺¹',
          description: 'A third board is dealt only if one player wins the main pot after the first two boards.',
          isSubHeader: true
        }
      ]
    },
    {
      key: 'lobby_feature_EV_CASHOUT',
      title: 'EV Cashout',
      icon: 'ev_cashout',
      content: 'EV Cashout is your assurance for your share of the pot and gives you complete control in all-in situations'
    },
    {
      key: 'lobby_feature_ANONYMOUS',
      title: 'Anonymous',
      icon: 'game_feature_icon_anonymous',
      content: 'Anonymous tables are ones which hide player identities, preventing tracking of player\'s stats.'
    },
    {
      key: 'lobby_feature_BOMB_POT',
      title: 'Bomb Pot',
      icon: 'game_feature_icon_bomb_pot',
      contents: [
        {
          header: 'Bomb Pot - Every Hand',
          description: 'In a bomb pot, all players post a mandatory ante to create the initial pot, and action begins at the flop.'
        },
        {
          header: 'Double Board',
          description:
            'In a bomb pot, two boards are dealt simultaneously, and players must use their hole cards to play on both boards at the same time.'
        }
      ]
    },
    {
      key: 'lobby_feature_BOMB_POT_RANDOM',
      title: 'Bomb Pot - Random Hands',
      icon: 'game_feature_icon_bomb_pot_random',
      contents: [
        {
          header: 'Bomb Pot - Random Hands',
          description: 'Bomb pot will be declared on random hands'
        }
      ]
    },
    {
      key: 'lobby_feature_SPLASH',
      title: 'Splash',
      icon: 'game_feature_icon_splash',
      content: 'Splash the pot feature drops money directly onto your cash game tables randomly in real time.'
    },
    {
      key: 'lobby_feature_CHIPS_OFFLOAD',
      title: 'Chips Offload',
      icon: 'game_feature_icon_offload',
      content: 'Chip Offload lets you instantly transfer a certain amount of your chips to your wallet without leaving the table.'
    },
    {
      key: 'lobby_feature_STRADDLE',
      title: 'Straddle',
      icon: 'game_feature_icon_straddle',
      content:
        'Straddle bet in is a voluntary blind bet that is placed by a player before the hole cards are dealt and is twice the big blind.'
    },
    {
      key: 'lobby_feature_ANTI_BANKING',
      title: 'Anti-Banking',
      icon: 'game_feature_icon_anti_banking',
      content:
        'If you leave the seat and buy-in again within the anti-banking time of this table, you will have to re-buy with the same stack as was at the time of leaving seat.'
    }
  ]
}
