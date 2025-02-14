import { StoreRef } from '@models'
import { images, REMOTE_ASSETS_BASE_URL } from '@utils'
import { getRemoteSource } from '@baazi-games/rn-utils-images'

const  getTourneyThemes = () => {
  const tourneyDesks = {}
  const tourneyBackgrounds = {}
  const tourneyThemeCount = StoreRef.store?.AppStaticConfigStore?.tournamentConfig?.tourneyThemeCount || 100
  for (let themeId = 0; themeId <= tourneyThemeCount; themeId++) {
    tourneyDesks[`tourneyDesk${themeId}`] = getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-${themeId}.webp`)
    tourneyBackgrounds[`tourneyBackground${themeId}`] = getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-${themeId}.webp`)
  }
  return { tourneyDesks, tourneyBackgrounds }
}

const { tourneyDesks, tourneyBackgrounds } = getTourneyThemes()

export const tableDesks = {
  classic: images.image_desk_1,
  modern: images.image_desk_2,
  futuristic: images.image_desk_3,
  retro: images.image_desk_4,
  theme5: images.image_desk_5,
  theme6: images.image_desk_6,
  tourneyDeskZoom: images.image_desk_tourney_zoom,
  tourneyDeskAof: images.image_desk_tourney_aof,
  tutorialDesk1: images.image_desk_tutorial_1,
  megaSplashDesk: images.image_desk_mega_splash,
  megaSplashDeskAof: images.image_desk_mega_splash_aof,
  ...tourneyDesks
}
export const tableBackgrounds = {
  classic: images.image_background_1,
  modern: images.image_background_2,
  futuristic: images.image_background_3,
  retro: images.image_background_4,
  theme5: images.image_background_5,
  theme6: images.image_background_6,
  tutorialBackground1: images.image_background_tutorial_1,
  tourneyBackgroundZoom: images.image_background_tourney_zoom,
  tourneyBackgroundAof: images.image_background_tourney_aof,
  megaSplashBackground: images.image_background_mega_splash,
  megaSplashBackgroundAof: images.image_background_mega_splash_aof,
  ...tourneyBackgrounds
}
