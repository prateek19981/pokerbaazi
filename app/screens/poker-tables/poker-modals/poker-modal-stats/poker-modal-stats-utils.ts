import { TABLE_SPECIFICATIONS, TABLE_SPECIFICATION_STATUS, TableSpecificationInterface } from './components'
import { State } from './components'

export const TableSpecificationsData: TableSpecificationInterface[] = [
  {
    key: TABLE_SPECIFICATIONS.ANTI_BANKING.key,
    title: TABLE_SPECIFICATIONS.ANTI_BANKING.value,
    icon: 'game_feature_icon_anti_banking',
    iconHeight: 12,
    iconWidth: 12,
    content: 'If you leave the seat and buy-in again within the anti-banking time of this table, you will have to re-buy with the same stack as was at the time of leaving seat.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.ANTI_BANKING.EXTRA_INFO
  },
  {
    key: TABLE_SPECIFICATIONS.CHIPS_OFFLOAD.key,
    title: TABLE_SPECIFICATIONS.CHIPS_OFFLOAD.value,
    icon: 'game_feature_icon_offload',
    iconHeight: 12,
    iconWidth: 12,
    content: 'Chip Offload lets you instantly transfer a certain amount of your chips to your wallet without leaving the table.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.CHIPS_OFFLOAD.EXTRA_INFO
  },
  {
    key: TABLE_SPECIFICATIONS.SPLASH.key,
    title: TABLE_SPECIFICATIONS.SPLASH.value,
    icon: 'game_feature_icon_splash',
    iconHeight: 12,
    iconWidth: 12,
    content: 'Splash the pot feature drops money directly onto your cash game tables randomly in real time.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: null
  },
  {
    key: TABLE_SPECIFICATIONS.RUN_IN_TWICE.key,
    title: TABLE_SPECIFICATIONS.RUN_IN_TWICE.value,
    icon: 'rit_interactive',
    iconHeight: 12,
    iconWidth: 12,
    contents: [
      {
        description: 'When players are all-in, the remaining community cards can be dealt in the following ways:'
      },
      {
        header: 'Run It Once',
        description: 'One board is dealt, the winner takes the whole pot.'
      },
      {
        header: 'Run It Twice',
        description: 'Two boards are dealt, with each half of the pot going to the winner of each board.'
      },
      {
        header: 'Run It Twice⁺¹',
        description: 'A third board is dealt only if one player wins the main pot after the first two boards.'
      }
    ],
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.RUN_IN_TWICE.EXTRA_INFO
  },
  {
    key: TABLE_SPECIFICATIONS.STRADDLE.key,
    title: TABLE_SPECIFICATIONS.STRADDLE.value,
    icon: 'game_feature_icon_straddle',
    iconHeight: 12,
    iconWidth: 12,
    content:
      'Straddle bet in is a voluntary blind bet that is placed by a player before the hole cards are dealt and is twice the big blind.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: null
  },
  {
    key: TABLE_SPECIFICATIONS.ANONYMOUS.key,
    title: TABLE_SPECIFICATIONS.ANONYMOUS.value,
    icon: 'game_feature_icon_anonymous',
    iconHeight: 12,
    iconWidth: 12,
    content: 'Anonymous tables are ones which hide player identities, preventing tracking of player\'s stats.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: null
  },
  {
    key: TABLE_SPECIFICATIONS.BOMB_POT.key,
    title: TABLE_SPECIFICATIONS.BOMB_POT.value,
    icon: 'game_feature_icon_bomb_pot',
    iconHeight: 12,
    iconWidth: 12,
    contents: [
      {
        header: 'Bomb Pot',
        description: 'In a bomb pot, all players post a mandatory ante to create the initial pot, and action begins at the flop. Players can choose tables with bomb pot every hand or randomised bomb pots.'
      },
      {
        header: 'Double Board',
        description: 'In a bomb pot, two boards are dealt simultaneously, and players must use their hole cards to play on both boards at the same time.'
      }
    ],
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.BOMB_POT.EXTRA_INFO
  }
]

export const LobbyFeatureSpecificationsData: TableSpecificationInterface[] = [
  {
    key: TABLE_SPECIFICATIONS.RUN_IN_TWICE.key,
    title: TABLE_SPECIFICATIONS.RUN_IN_TWICE.value,
    icon: 'rit_interactive',
    iconHeight: 12,
    iconWidth: 12,
    contents: [
      {
        header: 'Run It Multiple Times',
        description: 'When players are all-in, the remaining community cards can be dealt in the following ways:'
      },
      {
        header: 'Run It Once',
        description: 'One board is dealt, the winner takes the whole pot.',
        isSubHeader: true
      },
      {
        header: 'Run It Twice',
        description: 'Two boards are dealt, with each half of the pot going to the winner of each board.',
        isSubHeader: true
      },
      {
        header: 'Run It Twice⁺¹',
        description: 'A third board is dealt only if one player wins the main pot after the first two boards.',
        isSubHeader: true
      }
    ],
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.RUN_IN_TWICE.EXTRA_INFO
  },
  {
    key: TABLE_SPECIFICATIONS.ANONYMOUS.key,
    title: TABLE_SPECIFICATIONS.ANONYMOUS.value,
    icon: 'game_feature_icon_anonymous',
    iconHeight: 12,
    iconWidth: 12,
    content: 'Anonymous tables are ones which hide player identities, preventing tracking of player\'s stats.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: null
  },
  {
    key: TABLE_SPECIFICATIONS.BOMB_POT.key,
    title: TABLE_SPECIFICATIONS.BOMB_POT.value,
    icon: 'game_feature_icon_bomb_pot',
    iconHeight: 12,
    iconWidth: 12,
    contents: [
      {
        header: 'Bomb Pot - Every Hand',
        description: 'In a bomb pot, all players post a mandatory ante to create the initial pot, and action begins at the flop.'
      },
      {
        header: 'Double Board',
        description: 'In a bomb pot, two boards are dealt simultaneously, and players must use their hole cards to play on both boards at the same time.'
      }
    ],
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.BOMB_POT.EXTRA_INFO
  },
  {
    key: TABLE_SPECIFICATIONS.BOMB_POT_RANDOM.key,
    title: TABLE_SPECIFICATIONS.BOMB_POT_RANDOM.value,
    icon: 'game_feature_icon_bomb_pot_random',
    iconHeight: 12,
    iconWidth: 12,
    contents: [
      {
        header: 'Bomb Pot - Random Hands',
        description: 'Bomb pot will be declared on random hands'
      }
    ],
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.BOMB_POT.EXTRA_INFO
  },
  {
    key: TABLE_SPECIFICATIONS.SPLASH.key,
    title: TABLE_SPECIFICATIONS.SPLASH.value,
    icon: 'game_feature_icon_splash',
    iconHeight: 12,
    iconWidth: 12,
    content: 'Splash the pot feature drops money directly onto your cash game tables randomly in real time.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: null
  },
  {
    key: TABLE_SPECIFICATIONS.CHIPS_OFFLOAD.key,
    title: TABLE_SPECIFICATIONS.CHIPS_OFFLOAD.value,
    icon: 'game_feature_icon_offload',
    iconHeight: 12,
    iconWidth: 12,
    content: 'Chip Offload lets you instantly transfer a certain amount of your chips to your wallet without leaving the table.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.CHIPS_OFFLOAD.EXTRA_INFO
  },
  {
    key: TABLE_SPECIFICATIONS.STRADDLE.key,
    title: TABLE_SPECIFICATIONS.STRADDLE.value,
    icon: 'game_feature_icon_straddle',
    iconHeight: 12,
    iconWidth: 12,
    content:
      'Straddle bet in is a voluntary blind bet that is placed by a player before the hole cards are dealt and is twice the big blind.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: null
  },
  {
    key: TABLE_SPECIFICATIONS.ANTI_BANKING.key,
    title: TABLE_SPECIFICATIONS.ANTI_BANKING.value,
    icon: 'game_feature_icon_anti_banking',
    iconHeight: 12,
    iconWidth: 12,
    content: 'If you leave the seat and buy-in again within the anti-banking time of this table, you will have to re-buy with the same stack as was at the time of leaving seat.',
    status: TABLE_SPECIFICATION_STATUS.INACTIVE,
    extraInfo: TABLE_SPECIFICATIONS.ANTI_BANKING.EXTRA_INFO
  }
]

const featureStatusChecker = (tableFeature: TableSpecificationInterface, checkCondition: boolean): void => {
  tableFeature.status = checkCondition ? TABLE_SPECIFICATION_STATUS.ACTIVE : TABLE_SPECIFICATION_STATUS.INACTIVE
}

export const getTableSpecifications = (state: State): TableSpecificationInterface[] => {
  TableSpecificationsData.forEach((tableFeature: TableSpecificationInterface) => {
    switch (tableFeature.key) {
      case TABLE_SPECIFICATIONS.ANTI_BANKING.key:
        featureStatusChecker(tableFeature, state?.gameAntiBankingTime ?? false)
        tableFeature.extraInfo.TIME.value = `${state?.gameAntiBankingTime} MIN`
        break
      case TABLE_SPECIFICATIONS.CHIPS_OFFLOAD.key:
        featureStatusChecker(tableFeature, (state.gameTransferLimit && state.chipsOffloadEnabled) || false)
        tableFeature.extraInfo.WINNINGS_TRANSFER_LIMIT.value = `${state.gameTransferLimit} BB`
        break
      case TABLE_SPECIFICATIONS.RUN_IN_TWICE.key:
        featureStatusChecker(tableFeature, !state.isInteractiveRitEnabled ? state.gameRitAllowed : (!state.ngeGameConfig?.isRunItOnce || state.ngeGameConfig?.isRit || !!state.ngeGameConfig?.isRit2) && !state?.ngeGameConfig?.isDoubleBoard && !(state?.ngeGameConfig.handsInBombpot === 1 && state?.ngeGameConfig.isFixedHandBombpot && state?.ngeGameConfig.bombpotInducesDoubleBoard))
        if (state.isInteractiveRitEnabled) {
          tableFeature.extraInfo.TABLE_TYPE.value = state?.ngeGameConfig.isRit2 ? 'Run It Twice⁺¹' : state?.ngeGameConfig.isRit ? 'Run It Twice' : 'Interactive'
        }
        break
      case TABLE_SPECIFICATIONS.SPLASH.key:
        featureStatusChecker(tableFeature, state?.isSplashThePotEnabled ?? false)
        break
      case TABLE_SPECIFICATIONS.STRADDLE.key:
        featureStatusChecker(tableFeature, state?.gameStraddleAllowed)
        break
      case TABLE_SPECIFICATIONS.ANONYMOUS.key:
        featureStatusChecker(tableFeature, state?.gameAnonymous)
        break
      case TABLE_SPECIFICATIONS.BOMB_POT.key:
        featureStatusChecker(tableFeature, state?.gameIsBombPotEnabled ?? false)
        tableFeature.extraInfo.BOMB_POT_FREQUENCY.value = state?.gameIsBombPotHandFixed ? `Every ${state?.gameBombPotFixedFrequency === 1 ? 'hand' : `${state?.gameBombPotFixedFrequency} hands`}` : 'Random'
        tableFeature.extraInfo.BOMB_POT_ANTE.value = state?.gameBombPotMinAnte || state?.gameBombPotMaxAnte ? (state?.gameBombPotMinAnte !== state?.gameBombPotMaxAnte ? `${state?.gameBombPotMinAnte}-${state?.gameBombPotMaxAnte}` : `${state?.gameBombPotMaxAnte}`) + ' BB' : ''
        break
    }
  })
  return TableSpecificationsData
}
