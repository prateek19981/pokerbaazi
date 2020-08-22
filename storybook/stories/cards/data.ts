import upperCase from 'lodash/upperCase'
import flatten from 'lodash/flatten'

const suits = ['C', 'D', 'H', 'S']

const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'A', 'J', 'K', 'Q']

const createDesk = deck =>
  flatten(
    suits.map(suit =>
      values.map(value => ({
        deck,
        suit: upperCase(suit),
        rank: upperCase(value),
      })),
    ),
  )

export const solidCards = createDesk('solid')
export const lineartCards = createDesk('lineart')
