import { CameraRoll } from '@react-native-camera-roll/camera-roll'

const save = (uri: string) => {
  return new Promise((resolve, reject) => {
    CameraRoll.save(uri).then(res => {
      resolve(res)
    }).catch(e => {
      reject(e)
    })
  })
}

export const Camera = {
  save
}
