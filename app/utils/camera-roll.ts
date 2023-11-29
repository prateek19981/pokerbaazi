import { CameraRoll, SaveToCameraRollOptions } from '@react-native-camera-roll/camera-roll'

const save = (uri: string, options?: SaveToCameraRollOptions) => {
  return new Promise((resolve, reject) => {
    CameraRoll.save(uri, options).then(res => {
      resolve(res)
    }).catch(e => {
      reject(e)
    })
  })
}

export const Camera = {
  save
}
