import React from 'react'
import { CustomText, CustomView, IconAvatar } from '@components'
import { styles } from './change-avatar-toast.styles'
import { StoreRef, useStores } from '@models'
import { AvatarImageType, getAvatarIcon } from '@assets'
import { ACTIVE_AVATAR } from '@constants'
import { translate } from '@translate'
import { DATE_FORMAT, formatDate } from '@services'

interface ChangeAvatarToastProps {
  icon: AvatarImageType
}

const ChangeShuffledAvatarToast: React.FC<ChangeAvatarToastProps> = ({ icon }) => {
  const store = useStores()
  const badgeExpiryDate = formatDate(store.AppStaticConfigStore.shuffledConfig?.badgeExpiryDate, DATE_FORMAT.DD_MMM_YYYY)
  return (
    <CustomView style={styles.Container}>
      <IconAvatar style={styles.AvatarImage} icon={icon} activeAvatar={ACTIVE_AVATAR.INTERNAL} showRing />
      <CustomView style={styles.TextContainer}>
        <CustomText style={styles.TitleText}>{translate('shuffled.avatarOnDisplay')}</CustomText>
        <CustomText style={styles.SubtitleText}>{translate('shuffled.exclusiveAvatar')} {badgeExpiryDate}</CustomText>
      </CustomView>
    </CustomView>
  )
}

export const showChangeShuffledAvatarToast = (icon: AvatarImageType | number) => {
  const avatarId = typeof icon === 'number' ? getAvatarIcon(icon) : icon
  const snackbarData = {
    contentContainerCustomStyle: {
      borderWidth: 0
    },
    customComponent: <ChangeShuffledAvatarToast icon={avatarId} />,
    error: 'shuffled.savedSuccessfully'
  }
  StoreRef?.store?.ToasterStore.showSnackbar(snackbarData)
}