import { images } from '../../../../utils'

export interface CardMap {
  [key: string]: any
}

export type DeckType = 'classic'

export type CardType =
  | 'CB'
  | '2C'
  | '3C'
  | '4C'
  | '5C'
  | '6C'
  | '7C'
  | '8C'
  | '9C'
  | 'TC'
  | 'AC'
  | 'JC'
  | 'KC'
  | 'QC'
  | '2D'
  | '3D'
  | '4D'
  | '5D'
  | '6D'
  | '7D'
  | '8D'
  | '9D'
  | 'TD'
  | 'AD'
  | 'JD'
  | 'KD'
  | 'QD'
  | '2H'
  | '3H'
  | '4H'
  | '5H'
  | '6H'
  | '7H'
  | '8H'
  | '9H'
  | 'TH'
  | 'AH'
  | 'JH'
  | 'KH'
  | 'QH'
  | '2S'
  | '3S'
  | '4S'
  | '5S'
  | '6S'
  | '7S'
  | '8S'
  | '9S'
  | 'TS'
  | 'AS'
  | 'JS'
  | 'KS'
  | 'QS'

export const cards: CardMap = {
  classic: {
    'CB': images['image_back_1'],
    '2C': images['image_deck_1_2c'],
    '3C': images['image_deck_1_3c'],
    '4C': images['image_deck_1_4c'],
    '5C': images['image_deck_1_5c'],
    '6C': images['image_deck_1_6c'],
    '7C': images['image_deck_1_7c'],
    '8C': images['image_deck_1_8c'],
    '9C': images['image_deck_1_9c'],
    'TC': images['image_deck_1_10c'],
    'AC': images['image_deck_1_ac'],
    'JC': images['image_deck_1_jc'],
    'KC': images['image_deck_1_kc'],
    'QC': images['image_deck_1_qc'],
    '2D': images['image_deck_1_2d'],
    '3D': images['image_deck_1_3d'],
    '4D': images['image_deck_1_4d'],
    '5D': images['image_deck_1_5d'],
    '6D': images['image_deck_1_6d'],
    '7D': images['image_deck_1_7d'],
    '8D': images['image_deck_1_8d'],
    '9D': images['image_deck_1_9d'],
    'TD': images['image_deck_1_10d'],
    'AD': images['image_deck_1_ad'],
    'JD': images['image_deck_1_jd'],
    'KD': images['image_deck_1_kd'],
    'QD': images['image_deck_1_qd'],
    '2H': images['image_deck_1_2h'],
    '3H': images['image_deck_1_3h'],
    '4H': images['image_deck_1_4h'],
    '5H': images['image_deck_1_5h'],
    '6H': images['image_deck_1_6h'],
    '7H': images['image_deck_1_7h'],
    '8H': images['image_deck_1_8h'],
    '9H': images['image_deck_1_9h'],
    'TH': images['image_deck_1_10h'],
    'AH': images['image_deck_1_ah'],
    'JH': images['image_deck_1_jh'],
    'KH': images['image_deck_1_kh'],
    'QH': images['image_deck_1_qh'],
    '2S': images['image_deck_1_2s'],
    '3S': images['image_deck_1_3s'],
    '4S': images['image_deck_1_4s'],
    '5S': images['image_deck_1_5s'],
    '6S': images['image_deck_1_6s'],
    '7S': images['image_deck_1_7s'],
    '8S': images['image_deck_1_8s'],
    '9S': images['image_deck_1_9s'],
    'TS': images['image_deck_1_10s'],
    'AS': images['image_deck_1_as'],
    'JS': images['image_deck_1_js'],
    'KS': images['image_deck_1_ks'],
    'QS': images['image_deck_1_qs'],
  },
}

export const cardFans = {
  classic: {
    2: images.image_deck_1_fan_2,
    3: images.image_deck_1_fan_3,
    4: images.image_deck_1_fan_4,
    5: images.image_deck_1_fan_5,
    6: images.image_deck_1_fan_6,
  },
}

export const ALL_DECKS = Object.keys(cards) as DeckType[]
export const ALL_CARDS = Object.keys(cards['classic']) as CardType[]
