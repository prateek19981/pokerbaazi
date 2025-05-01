import { GAME_TILES } from '@constants'
import { ViewStyle } from 'react-native'

export interface CashLeaderboardHomeProps {
  route: RouteParamsType
}

export interface LeaderboardCarouselProps {
  isLoading: boolean
  containerStyles?: ViewStyle | ViewStyle[]
}

export interface LeaderboardCarouselItemProps extends PromotionData {
  onPress: () => void
}

export interface PromotionData {
  amount: number
  title: string
  duration: string
  description: string
  icon: string
  isActive: boolean
  isExpired?: boolean
  promotionUrl?: string
}

export interface GameTileProps {
  id: GAME_TILES
  primaryColor: string
  secondaryColor: string
  title: string
  image: CustomImageSourceType
  subtitle: string
  winnings: number | string
  isLoading: boolean
  onPress: (id) => void
  isAnyLeaderboardActive: boolean
}

export interface EarningTileProps {
  title: string
  amount: number
}

export interface MyEarningsProps {
  totalEarnings: number
  currentDayEarnings: number
  currentMonthEarnings: number
  currentWeekEarnings: number
}

export interface MyLeaderboardProps {
  route: {
    params: {
      navigationFrom: string
    }
  }
}

export interface LeaderboardFiltersProps {
  title: string
  selected: boolean
  subtitle?: string
  handlePress: (title: string) => void
  width?: number
  height?: number
}

export enum MyLeaderboardListFilters {
  ACTIVE = 'ACTIVE',
  RECENT = 'RECENT',
  PREFERRED = 'PREFERRED',
}

export interface TimeContainerProps {
  showDate?: boolean
  date?: string
  interval: string
  isBackgroundDark?: boolean
  isScaled?: boolean
}

export interface LeaderboardListCardProps {
  prizePool: string
  gameType: string
  paidPlaces: number
  stake: string
  stakesGroup: string
  isUpcoming?: boolean
  interval: string
  eventStartDate?: string
  startsIn?: string
  winnings: number
  rank: number
  coins: number
  onPress?: () => void
  animate?: boolean
  tooltipVisible?: boolean
}

export interface PaidPlacesProps {
  paidPlaces: number
  containerStyle?: ViewStyle
}

export interface PrizePoolProps {
  amount: string | number
  isScaled?: boolean
}
