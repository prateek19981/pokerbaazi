import { getSource } from './images.utils'

export const remoteImages = {
}

export const images = {
  ...remoteImages,
  'image_splash': getSource(require('../../screens/app-starter/assets/splash-screen-free.jpg')),
  'image_pokerbaazi_logo_free': getSource(require('../../screens/guest-welcome/assets/pokerbaazi-logo-full-white.png')),
  'image_free_join_vip': getSource(require('../../screens/lobby-home/assets/join-vip-free/join-vip.webp')),
  'image_free_join_vip_pop': getSource(require('../../screens/lobby-home/assets/join-vip-free/vip-pop-up.webp'))
}
