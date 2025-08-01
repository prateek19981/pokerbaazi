import { GameState } from '@services'
import { InfoType } from '../../../../poker-table-main/utils'
import { SharedComponentsRef } from '../../../../poker-table-main/import/use-game-shared-components'

export enum POKER_TABLE_SPECIFICATIONS_KEY {
  ANTI_BANKING = 'table_feature_ANTI_BANKING',
  CHIPS_OFFLOAD = 'table_feature_CHIPS_OFFLOAD',
  SPLASH = 'table_feature_SPLASH',
  RUN_IT_MULTIPLE_TIMES = 'table_feature_RUN_IT_MULTIPLE_TIMES',
  EV_CASHOUT = 'table_feature_EV_CASHOUT',
  STRADDLE = 'table_feature_STRADDLE',
  ANONYMOUS = 'table_feature_ANONYMOUS',
  BOMB_POT = 'table_feature_BOMB_POT'
}

export enum LOBBY_TABLE_SPECIFICATIONS_KEY {
  ANTI_BANKING = 'lobby_feature_ANTI_BANKING',
  CHIPS_OFFLOAD = 'lobby_feature_CHIPS_OFFLOAD',
  SPLASH = 'lobby_feature_SPLASH',
  RUN_IT_MULTIPLE_TIMES = 'lobby_feature_RUN_IT_MULTIPLE_TIMES',
  EV_CASHOUT = 'lobby_feature_EV_CASHOUT',
  STRADDLE = 'lobby_feature_STRADDLE',
  ANONYMOUS = 'lobby_feature_ANONYMOUS',
  BOMB_POT = 'lobby_feature_BOMB_POT'
}

export const TABLE_SPECIFICATIONS = {
  ANTI_BANKING: {
    key: 'table-feature-ANTI_BANKING',
    value: 'Anti-Banking',
    EXTRA_INFO: {
      TIME: {
        key: 'Time',
        value: ''
      }
    }
  },
  CHIPS_OFFLOAD: {
    key: 'table-feature-CHIPS_OFFLOAD',
    value: 'Chips Offload',
    EXTRA_INFO: {
      WINNINGS_TRANSFER_LIMIT: {
        key: 'Winnings Transfer Limit',
        value: ''
      }
    }
  },
  SPLASH: {
    key: 'table-feature-SPLASH',
    value: 'Splash'
  },
  RUN_IN_TWICE: {
    key: 'table-feature-RUN_IN_TWICE',
    value: 'Run It Multiple Times',
    EXTRA_INFO: {
      TABLE_TYPE: {
        key: 'Table Type',
        value: ''
      }
    }
  },

  EV_CASHOUT: {
    key: 'table-feature-EV_CASHOUT',
    value: 'EV Cashout'
  },
  STRADDLE: {
    key: 'table-feature-STRADDLE',
    value: 'Straddle'
  },
  ANONYMOUS: {
    key: 'table-feature-ANONYMOUS',
    value: 'Anonymous'
  },
  BOMB_POT: {
    key: 'table-feature-BOMB_POT',
    value: 'Bomb Pot',
    EXTRA_INFO: {
      BOMB_POT_FREQUENCY: {
        key: 'Bomb Pot Frequency',
        value: ''
      },
      BOMB_POT_ANTE: {
        key: 'Bomb Pot Ante',
        value: ''
      }
    }
  },
  BOMB_POT_RANDOM: {
    key: 'table-feature-BOMB_POT_RANDOM',
    value: 'Bomb Pot - Random Hands'
  }
}

export enum TABLE_SPECIFICATION_STATUS {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive'
}

interface Content {
  icon?: string
  header?: string
  description: string
  isSubHeader?: boolean
}

interface ExtraInfo {
  [key: string]: {
    key: string
    value: string
    desc?: string
  }
}

interface KnowMore {
  key: InfoType
}

export interface TableSpecificationInterface {
  key: string
  title: string
  icon: string
  iconHeight: number
  iconWidth: number
  content?: string
  contents?: Content[]
  status?: string
  extraInfo: ExtraInfo | null
  knowMore?: KnowMore
  potInfo?: ExtraInfo | null
  upperThreshold?: ExtraInfo | null
  isNewSpecification?: boolean
}

export interface LobbyFeatureSpecificationsInterface {
  key: string
  title: string
  icon: string
  content?: string
  contents?: Content[]
}

export interface LobbyFeatureSpecificationsV3Interface {
  specifications: LobbyFeatureSpecificationsInterface[]
}

export interface ExtraInfoProps {
  extraInfoData: {
    [key: string]: {
      key: string
      value: string
      desc?: string
    }
  }
  showNewTag?: boolean
  isMinPot?: boolean
  isUpperThreshold?: boolean
}

export interface State extends GameState {
  chipsOffloadEnabled?: boolean
  isSplashThePotEnabled?: boolean
  gameTableTypeValue?: string
  isInteractiveRitEnabled?: boolean
  isEvCashoutEnabled?: boolean
  isNewEvIRitUiEnabled?: boolean
}

export interface TableSpecificationsProps {
  onAntiBankingInfoIconPress: () => void
  sharedComponents: SharedComponentsRef
}
