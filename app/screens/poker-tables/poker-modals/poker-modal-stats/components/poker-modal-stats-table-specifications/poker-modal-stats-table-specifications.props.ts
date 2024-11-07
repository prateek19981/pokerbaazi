import { GameState } from '@services'
import { ImageType } from '@assets'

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
  header?: string
  description: string
  isSubHeader?: boolean
}

interface ExtraInfo {
  [key: string]: {
    key: string
    value: string
  }
}

export interface TableSpecificationInterface {
  key: string
  title: string
  icon: ImageType
  iconHeight: number
  iconWidth: number
  content?: string
  contents?: Content[]
  status?: string
  extraInfo: ExtraInfo | null
}

export interface ExtraInfoProps {
  extraInfoData: {
    [key: string]: {
      key: string
      value: string
    }
  }
}

export interface State extends GameState {
  chipsOffloadEnabled?: boolean
  isSplashThePotEnabled?: boolean
  gameTableTypeValue?: string
  isInteractiveRitEnabled?: boolean
}

export interface TableSpecificationsProps {
  onAntiBankingInfoIconPress: () => void
}
