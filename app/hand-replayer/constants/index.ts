export const GameVariants = {
  '1': 'Hold\'em',
  '2': '4 PLO',
  '17': '5 PLO',
  '18': 'Texas 6+',
  '20': '6 PLO',
  '21': 'Super Hold\'em'
}

export enum GAME_ID {
  HOLD_EM = 1,
  PLO_4 = 2,
  PLO_5 = 17,
  PLO_6 = 20,
  SUPER_HOLD_EM = 21
}

export enum NUMBER_OF_CARDS {
  PLO_4 = 4,
  PLO_5 = 5,
  PLO_6 = 6,
  HOLD_EM = 2,
  SUPER_HOLD_EM = 3
}

export const SHARE_TEMPLATE = {
  shareTitle: 'Checkout this hand on Pokerbaazi',
  shareMessage: 'Checkout this hand on Pokerbaazi __LINK__',
}
