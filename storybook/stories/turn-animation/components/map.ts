
import { ImageRequireSource } from 'react-native'

import back from '../assets/cards-svg/back.svg'
import front from '../assets/cards-svg/front.svg'
import jokerBlack from '../assets/cards-svg/joker-black.svg'
import jokerRed from '../assets/cards-svg/joker-red.svg'
// -------------------------------------------------------//
import clubs10 from '../assets/cards-svg/clubs-10.svg'
import clubs2 from '../assets/cards-svg/clubs-2.svg'
import clubs3 from '../assets/cards-svg/clubs-3.svg'
import clubs4 from '../assets/cards-svg/clubs-4.svg'
import clubs5 from '../assets/cards-svg/clubs-5.svg'
import clubs6 from '../assets/cards-svg/clubs-6.svg'
import clubs7 from '../assets/cards-svg/clubs-7.svg'
import clubs8 from '../assets/cards-svg/clubs-8.svg'
import clubs9 from '../assets/cards-svg/clubs-9.svg'
import clubsAce from '../assets/cards-svg/clubs-ace.svg'
import clubsFront from '../assets/cards-svg/clubs-front.svg'
import clubsJack from '../assets/cards-svg/clubs-jack.svg'
import clubsKing from '../assets/cards-svg/clubs-king.svg'
import clubsQueen from '../assets/cards-svg/clubs-queen.svg'
import clubsUnknown from '../assets/cards-svg/clubs-unknown.svg'
// -------------------------------------------------------//
import diamonds10 from '../assets/cards-svg/diamonds-10.svg'
import diamonds2 from '../assets/cards-svg/diamonds-2.svg'
import diamonds3 from '../assets/cards-svg/diamonds-3.svg'
import diamonds4 from '../assets/cards-svg/diamonds-4.svg'
import diamonds5 from '../assets/cards-svg/diamonds-5.svg'
import diamonds6 from '../assets/cards-svg/diamonds-6.svg'
import diamonds7 from '../assets/cards-svg/diamonds-7.svg'
import diamonds8 from '../assets/cards-svg/diamonds-8.svg'
import diamonds9 from '../assets/cards-svg/diamonds-9.svg'
import diamondsAce from '../assets/cards-svg/diamonds-ace.svg'
import diamondsFront from '../assets/cards-svg/diamonds-front.svg'
import diamondsJack from '../assets/cards-svg/diamonds-jack.svg'
import diamondsKing from '../assets/cards-svg/diamonds-king.svg'
import diamondsQueen from '../assets/cards-svg/diamonds-queen.svg'
import diamondsUnknown from '../assets/cards-svg/diamonds-unknown.svg'
// -------------------------------------------------------//
import hearts10 from '../assets/cards-svg/hearts-10.svg'
import hearts2 from '../assets/cards-svg/hearts-2.svg'
import hearts3 from '../assets/cards-svg/hearts-3.svg'
import hearts4 from '../assets/cards-svg/hearts-4.svg'
import hearts5 from '../assets/cards-svg/hearts-5.svg'
import hearts6 from '../assets/cards-svg/hearts-6.svg'
import hearts7 from '../assets/cards-svg/hearts-7.svg'
import hearts8 from '../assets/cards-svg/hearts-8.svg'
import hearts9 from '../assets/cards-svg/hearts-9.svg'
import heartsAce from '../assets/cards-svg/hearts-ace.svg'
import heartsFront from '../assets/cards-svg/hearts-front.svg'
import heartsJack from '../assets/cards-svg/hearts-jack.svg'
import heartsKing from '../assets/cards-svg/hearts-king.svg'
import heartsQueen from '../assets/cards-svg/hearts-queen.svg'
import heartsUnknown from '../assets/cards-svg/hearts-unknown.svg'
// -------------------------------------------------------//
import spades10 from '../assets/cards-svg/spades-10.svg'
import spades2 from '../assets/cards-svg/spades-2.svg'
import spades3 from '../assets/cards-svg/spades-3.svg'
import spades4 from '../assets/cards-svg/spades-4.svg'
import spades5 from '../assets/cards-svg/spades-5.svg'
import spades6 from '../assets/cards-svg/spades-6.svg'
import spades7 from '../assets/cards-svg/spades-7.svg'
import spades8 from '../assets/cards-svg/spades-8.svg'
import spades9 from '../assets/cards-svg/spades-9.svg'
import spadesAce from '../assets/cards-svg/spades-ace.svg'
import spadesFront from '../assets/cards-svg/spades-front.svg'
import spadesJack from '../assets/cards-svg/spades-jack.svg'
import spadesKing from '../assets/cards-svg/spades-king.svg'
import spadesQueen from '../assets/cards-svg/spades-queen.svg'
import spadesUnknown from '../assets/cards-svg/spades-unknown.svg'

export interface CardMap {
  [key: string]: any
}

export const Map: CardMap = {
  back: back,
  'CLUBS-TEN': clubs10,
  'CLUBS-TWO': clubs2,
  'CLUBS-THREE': clubs3,
  'CLUBS-FOUR': clubs4,
  'CLUBS-FIVE': clubs5,
  'CLUBS-SIX': clubs6,
  'CLUBS-SEVEN': clubs7,
  'CLUBS-EIGHT': clubs8,
  'CLUBS-NINE': clubs9,
  'CLUBS-ACE': clubsAce,
  'CLUBS-front': clubsFront,
  'CLUBS-JACK': clubsJack,
  'CLUBS-KING': clubsKing,
  'CLUBS-QUEEN': clubsQueen,
  'CLUBS-unknown': clubsUnknown,
  'DIAMONDS-TEN': diamonds10,
  'DIAMONDS-TWO': diamonds2,
  'DIAMONDS-THREE': diamonds3,
  'DIAMONDS-FOUR': diamonds4,
  'DIAMONDS-FIVE': diamonds5,
  'DIAMONDS-SIX': diamonds6,
  'DIAMONDS-SEVEN': diamonds7,
  'DIAMONDS-EIGHT': diamonds8,
  'DIAMONDS-NINE': diamonds9,
  'DIAMONDS-ACE': diamondsAce,
  'DIAMONDS-front': diamondsFront,
  'DIAMONDS-JACK': diamondsJack,
  'DIAMONDS-KING': diamondsKing,
  'DIAMONDS-QUEEN': diamondsQueen,
  'DIAMONDS-unknown': diamondsUnknown,
  front: front,
  'HEARTS-TEN': hearts10,
  'HEARTS-TWO': hearts2,
  'HEARTS-THREE': hearts3,
  'HEARTS-FOUR': hearts4,
  'HEARTS-FIVE': hearts5,
  'HEARTS-SIX': hearts6,
  'HEARTS-SEVEN': hearts7,
  'HEARTS-EIGHT': hearts8,
  'HEARTS-NINE': hearts9,
  'HEARTS-ACE': heartsAce,
  'HEARTS-front': heartsFront,
  'HEARTS-JACK': heartsJack,
  'HEARTS-KING': heartsKing,
  'HEARTS-QUEEN': heartsQueen,
  'HEARTS-unknown': heartsUnknown,
  'JOKER-BLACK': jokerBlack,
  'JOKER-RED': jokerRed,
  'SPADES-TEN': spades10,
  'SPADES-TWO': spades2,
  'SPADES-THREE': spades3,
  'SPADES-FOUR': spades4,
  'SPADES-FIVE': spades5,
  'SPADES-SIX': spades6,
  'SPADES-SEVEN': spades7,
  'SPADES-EIGHT': spades8,
  'SPADES-NINE': spades9,
  'SPADES-ACE': spadesAce,
  'SPADES-front': spadesFront,
  'SPADES-JACK': spadesJack,
  'SPADES-KING': spadesKing,
  'SPADES-QUEEN': spadesQueen,
  'SPADES-unknown': spadesUnknown
}

export default Map
