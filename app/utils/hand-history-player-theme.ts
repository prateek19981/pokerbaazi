import { colors } from '@theme'

interface ActionColorTheme {
  backgroundColor: string
  color: string
}

export const getActionColorTheme = (action: string): ActionColorTheme => {
  const newAction = action?.trim().toLowerCase() || ''
  switch (newAction) {
    case 'fold':
      return { backgroundColor: colors.palette.green36, color: colors.palette.black21 }
    case 'bet':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'raise':
      return { backgroundColor: colors.palette.orange15, color: colors.palette.white }
    case 'call':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'check':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'allin':
      return { backgroundColor: colors.palette.redA8, color: colors.palette.white }
    case 'sb':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'bb':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'straddle':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    default:
      return { backgroundColor: colors.palette.black46, color: colors.palette.white }
  }
}

export const playerActionText = (action: string): string => {
  const newAction = action?.trim()?.toLowerCase()
  switch (newAction) {
    case 'sb':
      return 'SB'
    case 'bb':
      return 'BB'
    case 'call':
      return 'Call'
    case 'fold':
      return 'Fold'
    case 'check':
      return 'Check'
    case 'other':
      return 'Other'
    case 'raise':
      return 'Raise'
    case 'allin':
      return 'All-in'
    case 'postbb':
      return 'Post BB'
    case 'straddle':
      return 'Straddle'
    case 'return':
      return 'Return'
    case 'muck':
      return 'Muck'
    case 'utg_1':
      return 'UTG+1'
    case 'btn':
      return 'BTN'
    default:
      return action
  }
}
