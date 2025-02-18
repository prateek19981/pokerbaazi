import { config } from '@config'
import { Device, getRemoteSource, images } from '@utils'

export interface ThemeProps {
  id: number | string
  isTourney?: boolean
}

export enum TableThemeType {
  DESK = 'desk',
  BACKGROUND = 'background'
}

interface ImageReturnType {
  uri: string
}

type ThemeMap = Record<string, ImageReturnType>

const REMOTE_ASSETS_BASE_URL = Device.isRelease ? config.REMOTE_ASSETS_URL : config.REMOTE_ASSETS_URL_STAGING

const getDeskImage = (id: string): ImageReturnType => getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-${id}.webp`)
const getDeskBackground = (id: string): ImageReturnType => getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-${id}.webp`)

const getTourneyImage = (id: string): ImageReturnType => getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/desks/desk-tourney-${id}.webp`)
const getTourneyBackground = (id: string): ImageReturnType => getRemoteSource(`${REMOTE_ASSETS_BASE_URL}/table-theme/backgrounds/background-tourney-${id}.webp`)

const deskImage: ThemeMap = {
  classic: images.image_desk_1,
  modern: images.image_desk_2,
  futuristic: images.image_desk_3,
  retro: images.image_desk_4,
  tourneyDeskZoom: images.image_desk_tourney_zoom,
  tourneyDeskAof: images.image_desk_tourney_aof,
  tutorialDesk1: images.image_desk_tutorial_1,
  megaSplashDesk: images.image_desk_mega_splash,
  megaSplashDeskAof: images.image_desk_mega_splash_aof
}

const backgroundImage: ThemeMap = {
  classic: images.image_background_1,
  modern: images.image_background_2,
  futuristic: images.image_background_3,
  retro: images.image_background_4,
  tutorialBackground1: images.image_background_tutorial_1,
  tourneyBackgroundZoom: images.image_background_tourney_zoom,
  tourneyBackgroundAof: images.image_background_tourney_aof,
  megaSplashBackground: images.image_background_mega_splash,
  megaSplashBackgroundAof: images.image_background_mega_splash_aof
}

const getThemeImage = (
  id: string,
  themeMap: ThemeMap,
  getImage: (id: string) => ImageReturnType
): ImageReturnType => themeMap[id] ?? getImage(id)

export const getTheme = (type: TableThemeType, { id = 1, isTourney = false }: ThemeProps): ImageReturnType => {
  const themeMap = type === TableThemeType.DESK ? deskImage : backgroundImage
  // in case of tourney that don't have pre set theme then we use backgroundImage
  const isTourneyTheme = typeof id !== 'string' && isTourney
  const getImage = type === TableThemeType.DESK ? (isTourneyTheme ? getTourneyImage : getDeskImage) : (isTourneyTheme ? getTourneyBackground : getDeskBackground)
  // NOTE: `id` may come in the format 'theme1', 'theme2', etc. from `tableThemeConfig`
  return getThemeImage(String(id).replaceAll('theme', ''), themeMap, getImage)
}