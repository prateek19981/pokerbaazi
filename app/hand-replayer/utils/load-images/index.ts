const getImages = () => {
  return require('./images.pokerbaazi')
}

let _avatarImages = {}

export const images = getImages().images

export const setAvatarImages = (avatarImages: any) => {
  _avatarImages = avatarImages
}

export const getAvatarIcon = (avatarId = 1) => {
  avatarId = Number(avatarId % 29)
  const _images = { ...images, ..._avatarImages }
  return _images[`image_avatar_${avatarId}`] ?? images['image_avatar_1']
}
