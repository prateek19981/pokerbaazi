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
    require('../screens/poker-table-main/assets/table-switch-normal.png'),
    require('../screens/poker-table-main/assets/table-switch-active.png'),
    require('../components/icon-avatar/assets/avatar-0.png'),
    require('../components/icon-avatar/assets/avatar-1.png'),
    require('../components/icon-avatar/assets/avatar-2.png'),
    require('../components/icon-avatar/assets/avatar-3.png'),
    require('../components/icon-avatar/assets/avatar-4.png'),
    require('../components/icon-avatar/assets/avatar-5.png'),
    require('../components/icon-avatar/assets/avatar-6.png'),
    require('../components/icon-avatar/assets/avatar-7.png'),
    require('../components/icon-avatar/assets/avatar-8.png'),
  ]
  await Promise.all(
    loadImages(images)
  )
}
