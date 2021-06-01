import { HeaderProps } from '@components'

export interface ScreenHeaderProps extends HeaderProps {
  title?: string
  showBackButton?: boolean
  onBackButtonPress?: () => void
  showUserAvatar?: boolean
  avatarImage?
  onUserAvatarPress?: () => void
  showTitleDropDown?: boolean
  backButtonColor?: string
  titleColor?: string
}
