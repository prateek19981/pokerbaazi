import upperCase from 'lodash/upperCase'
import flatten from 'lodash/flatten'

const suits = [
  'club',
  'diamond',
  'heart',
  'spade',
]

const values = [
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'ace',
  'jack',
  'king',
  'queen',
]

const createDesk = (deck) => flatten(suits.map(suit => (
  values.map(value => ({
    deck,
    suit: upperCase(suit),
    value: upperCase(value),
  }))
)))

export const solidCards = createDesk('solid')
export const lineartCards = createDesk('lineart')
