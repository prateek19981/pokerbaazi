import { Asset } from 'expo-asset'
import { Image } from 'react-dom'

export const loadImage = (image) => {
  if (typeof image === 'string') {
    return Image.prefetch(image)
  } else {
    return Asset.fromModule(image).downloadAsync()
  }
}

export const loadImages = (images) => images.map(image => loadImage(image))

export const initImages = async () => {
  const images = [
    require('../screens/poker-table-view/assets/desk.png'),
    require('../screens/poker-table-main/components/table-blocker/assets/pokerbaazi-logo.png'),
    require('../screens/poker-table-main/components/table-tabs/assets/table-switch-normal.png'),
    require('../screens/poker-table-main/components/table-tabs/assets/table-switch-active.png'),
    require('../components/icon-avatar/assets/avatar-0.png'),
    require('../components/icon-avatar/assets/avatar-1.png'),
    require('../components/icon-avatar/assets/avatar-2.png'),
    require('../components/icon-avatar/assets/avatar-3.png'),
    require('../components/icon-avatar/assets/avatar-4.png'),
    require('../components/icon-avatar/assets/avatar-5.png'),
    require('../components/icon-avatar/assets/avatar-6.png'),
    require('../components/icon-avatar/assets/avatar-7.png'),
    require('../components/icon-avatar/assets/avatar-8.png'),
    // main-card
    require('../screens/lobby-home/components/main-card/assets/cash-games/cash-games.png'),
    require('../screens/lobby-home/components/main-card/assets/tournaments/tournaments.png'),
    require('../screens/lobby-home/components/main-card/assets/freerolls/freerolls.png'),
    require('../screens/lobby-home/components/main-card/assets/open-face/open-face.png'),
    require('../screens/lobby-home/components/main-card/assets/sit-and-go/sit-and-go.png'),
    // Icon home-cash-games
    require('../screens/home-cash-games/components/list-item/assets/cash-games-blinds-icon.png'),
    require('../screens/home-cash-games/components/list-item/assets/cash-games-players-icon.png'),
    require('../screens/home-cash-games/components/list-item/assets/cash-games-buy-in-icon.png')
  ]
  await Promise.all(
    loadImages(images)
  )
}
