import { getAvatarIcon, getAvatarImage, getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { makeStyle } from './aic-invite-step-2.styles'

interface AicInviteResponse {
  status?: string
  invitedUsername?: string
  invitedContact?: string
  avatarImg?: number
  activeAvatar?: string
  avatarExternalImage?: string
}

interface IAicInviteStep2 {
  handleClose: () => void
}
export const AicInviteStep2: React.FC<IAicInviteStep2> = observer(({ handleClose }) => {
  const { colors } = useTheme()
  const styles = makeStyle(colors)
  const store = useStores()
  const { inviteResponse } = store.AICStore

  const { invitedUsername = '', invitedContact = '', avatarImg, activeAvatar, avatarExternalImage }: AicInviteResponse = inviteResponse || {}

  const userImage = getAvatarIcon(avatarImg)
  const userAvatarExternalImage = avatarExternalImage
  const userIconSource =
    activeAvatar === ACTIVE_AVATAR.EXTERNAL && userAvatarExternalImage && userAvatarExternalImage.length > 0
      ? { uri: userAvatarExternalImage }
      : getAvatarImage(userImage)

  return (
    <CustomView style={styles.InnerContainer1}>
      <CustomImage source={getImage('image_aic_invite_message')} style={styles.ImageAicIcons} />

      <CustomText style={styles.TextStyle}>Invite Sent!</CustomText>

      <CustomView style={styles.TextRow}>
        <CustomText style={styles.HelpTextStyle}>{'You\'ve successfully invited'}</CustomText>
        <CustomImage source={userIconSource} style={styles.AvatarImg} />
        <CustomText style={styles.UsernameTextStyle}>{`${invitedUsername}`}</CustomText>
        {invitedContact && <CustomText style={styles.UsernameTextStyle}>{`(${invitedContact})`}</CustomText>}
        <CustomText style={styles.HelpTextStyle}>{' to the ALL-IN CLUB membership'}</CustomText>
      </CustomView>

      <CustomText style={styles.BtnHelpTextStyle}>{'Your invitee will receive the invitation in their PokerBaazi app'}</CustomText>

      <CustomButton
        title="Close"
        type="solid"
        style={styles.ChangeNowBtn}
        titleStyle={styles.ChangeNowBtnText}
        loaderColor={colors.palette.white}
        onPress={handleClose}
      />
    </CustomView>
  )
})
