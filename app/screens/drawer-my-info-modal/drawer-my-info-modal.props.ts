export interface DrawerUpdateUserAvatarProps {
  route?: any
}

export interface AvatarImageBackgroundProps {
  isExternalImageSelected: boolean
  source: CustomImageSourceType
}

export interface ConnectFacebookProps {
  configEnabled: boolean
  isExternalImageSelected: boolean
  handleFacebookConnect: () => void
  hanldleFacebookSync: () => void
}

export interface FooterProps {
  disabled: boolean
  onChangePress: () => void
}
