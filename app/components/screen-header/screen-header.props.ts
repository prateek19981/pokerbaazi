import { HeaderProps } from 'react-native-elements'

export interface ScreenHeaderProps extends HeaderProps {
  title?: string
  showBackButton?: boolean
  onBackButtonPress?: () => void
  showUserAvatar?: boolean
  avatarImage?
  onUserAvatarPress?: () => void
  showTitleDropDown?: boolean
}
