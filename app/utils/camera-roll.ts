import { CameraRoll, PhotoIdentifier, SaveToCameraRollOptions } from '@react-native-camera-roll/camera-roll'

const save = async (uri: string, options?: SaveToCameraRollOptions): Promise<PhotoIdentifier> => new Promise((resolve, reject) => {
  CameraRoll.saveAsset(uri, options).then(res => {
    resolve(res)
  }).catch(e => {
    reject(e)
  })
})

export const Camera = {
  save
}
