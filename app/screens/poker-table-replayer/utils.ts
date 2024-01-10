import { images } from '@utils'

export const getUserAvatar = (avatarId: number) => {
  avatarId = Number(avatarId % 29)
  const key = `image_avatar_${avatarId}`

  if (images?.[key]?.uri) {
    return {
      [`${key}`]: { uri: images[key].uri },
    }
  }

  return {}
}

export const getGameNameType = (name: string) => {
  switch (name) {
    case 'all_in_fold':
    case 'AllInfold' :
      return 'AOF'
    case 'zoom':
    case 'Zoom':
      return 'ZOOM'
    default:
      return ''
  }
}

export const getGameListName = (gameName: string) => {
  switch (gameName) {
    case 'all_in_fold':
      return 'AllInfold'
    case 'zoom':
      return 'Zoom'
    case 'ring':
    default:
      return gameName
  }
}

export const getGameNameFromGameState = (gameState: any) => {
  if (!gameState) {
    return ''
  }
  let gameName = ''
  if (gameState.isAllInFold) {
    gameName = 'AllInfold'
  } else if (gameState.isZoomGame) {
    gameName = 'Zoom'
  } else if (gameState.isPracticeGame) {
    gameName = 'PracticeGame'
  } else if (gameState.isCashGame) {
    gameName = 'CashGame'
  } else if (gameState.isFreeRollTourney) {
    gameName = 'FreeRoll'
  } else if (gameState.isSng) {
    gameName = 'SitAndGo'
  } else if (gameState.isTournament) {
    gameName = 'Tournament'
  } else {
    gameName = 'PrivateGame'
  }

  return gameName
}
