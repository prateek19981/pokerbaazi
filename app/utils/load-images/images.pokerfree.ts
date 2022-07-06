import { getRemoteSource, getSource } from './images.utils'
import { config } from '@config'

export const remoteImages = {
  'image_free_join_vip': getRemoteSource(`${config.REMOTE_ASSETS_URL}/assets/free-app/join-vip.webp`),
  'image_game_type_logo_1': getRemoteSource(`${config.REMOTE_ASSETS_URL}/assets/free-app/image_game_type_logo_1.webp`),
  'image_game_type_logo_2': getRemoteSource(`${config.REMOTE_ASSETS_URL}/assets/free-app/image_game_type_logo_2.webp`),
  'image_game_type_logo_17': getRemoteSource(`${config.REMOTE_ASSETS_URL}/assets/free-app/image_game_type_logo_17.webp`),
  'image_game_type_logo_20': getRemoteSource(`${config.REMOTE_ASSETS_URL}/assets/free-app/image_game_type_logo_20.webp`),
  'image_game_type_logo_18': getRemoteSource(`${config.REMOTE_ASSETS_URL}/assets/free-app/image_game_type_logo_18.webp`),
}

export const images = {
  ...remoteImages,
  'image_splash': getSource(require('../../screens/app-starter/assets/splash-screen-free.jpg')),
  'signup_brand_logo': getSource(require('../../screens/poker-school-guest-login-mobile-number/assets/sign-up-brand-logo.webp')),
  'image_pokerbaazi_logo_free': getSource(require('../../screens/guest-welcome/assets/pokerbaazi-logo-full-white.png')),
}
