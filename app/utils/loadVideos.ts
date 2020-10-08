import { Asset } from 'expo-asset'

export const loadVideo = (image) => Asset.fromModule(image).downloadAsync()

export const loadVideos = (images) => images.map(image => loadVideo(image))

export const initVideo = async () => {
  const videos = [
    require('../screens/app-update/assets/splash.mp4'),
  ]
  await Promise.all(
    loadVideos(videos)
  )
}
