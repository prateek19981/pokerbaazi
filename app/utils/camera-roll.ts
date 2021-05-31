import CameraRoll from '@react-native-community/cameraroll'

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
