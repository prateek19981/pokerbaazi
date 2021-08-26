import { HeaderProps } from '@components'

export interface ScreenHeaderProps extends HeaderProps {
  title?: string
  showBackButton?: boolean
  onBackButtonPress?: () => void
  avatarImage?: any
  onUserAvatarPress?: () => void
  showTitleDropDown?: boolean
  backButtonColor?: string
  titleColor?: string
  barStyle?: any
}
