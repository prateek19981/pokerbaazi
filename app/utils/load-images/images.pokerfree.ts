import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { config } from '@config'

const REMOTE_ASSETS_BASE_URL = config.REMOTE_ASSETS_URL
const APP_STATIC_IMAGE_URL = config.STATIC_IMAGE_CONFIG_BASE_URL

export const remoteImages = {
  // App Splash Screen Image
  'image_app_launch_splash': getRemoteSource(`${APP_STATIC_IMAGE_URL}/assets/splash/splash-image-free.webp`),

  'image_free_join_vip': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/free-app/join-vip.webp`),
  'image_game_type_logo_1': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/free-app/image_game_type_logo_1.webp`),
  'image_game_type_logo_2': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/free-app/image_game_type_logo_2.webp`),
  'image_game_type_logo_17': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/free-app/image_game_type_logo_17.webp`),
  'image_game_type_logo_20': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/free-app/image_game_type_logo_20.webp`),
  'image_game_type_logo_18': getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/free-app/image_game_type_logo_18.webp`),
}

export const images = {
  ...remoteImages,
  'image_app_launch_splash_placeholder': getSource(require('../../screens/app-launch/app-launch-main/assets/splash-image-free.webp')),
  'signup_brand_logo': getSource(require('../../screens/guest-screens/guest-login-mobile-number/assets/sign-up-brand-logo-school.webp')),
}
