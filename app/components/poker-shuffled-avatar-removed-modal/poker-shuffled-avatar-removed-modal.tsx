import React from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CustomImage, CustomFastText, CustomTouchableOpacity, CustomView, Icon, IconAvatar, SwipeModal } from '@components'
import { styles } from './poker-shuffled-avatar-removed-modal.styles'
import { translate } from '@translate'
import { getAvatarIcon, getImage } from '@assets'
import { useNavigation } from '@react-navigation/native'
import { DATE_FORMAT, formatDate } from '@services'
import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const PokerShuffledAvatarRemovedModal = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { isAvatarBadgeExpirySheetVisible, toggleAvatarBadgeExpirySheetVisbility, selectedShuffledAvatarId } = store.PokerShuffledStore
  const { avatarId } = store.AuthStore

  const shuffledConfig = store.AppStaticConfigStore?.shuffledConfig
  const expireBadgeDate = formatDate(shuffledConfig.badgeExpiryDate, DATE_FORMAT.DD_MMM_YYYY)

  const hideModal = (): void => {
    toggleAvatarBadgeExpirySheetVisbility(false)
  }

  const onPressStartExploring = (): void => {
    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_BOTTOMSHEET_CLICKED, store.AuthStore, {source: 'avatar_expiry'})
    hideModal()
    navigation.navigate('DrawerUpdateUserAvatar')
  }

  return (
    <SwipeModal
      enableSwipe={true}
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      isVisible={isAvatarBadgeExpirySheetVisible}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animationOffset={350}
    >
      <CustomView style={styles.ModalContentContainer}>
        <CustomView style={styles.ImageBackgroundStyle}>
          <CustomImage source={getImage('star_element')} style={styles.ImageStyle} />
        </CustomView>
        <CustomView style={styles.IconsContainer}>
          <IconAvatar showRing icon={getAvatarIcon(Number(selectedShuffledAvatarId))} style={styles.LeftIcon} />
          <CustomView style={styles.ArrowContainer}>
            <Icon name="more-arrow" color={colors.palette.blue04} size={6} />
            <Icon name="more-arrow" color={colors.palette.blue04} size={10} />
            <Icon name="more-arrow" color={colors.palette.blue04} size={14} />
          </CustomView>
          <IconAvatar showRing icon={getAvatarIcon(avatarId || 1)} style={styles.RightIcon} />
        </CustomView>
        <CustomFastText style={styles.AvatarsRemoved}>{translate('shuffled.specialAvatarRemoved')}</CustomFastText>
        <CustomFastText style={styles.ExpiredText}>{translate('shuffled.expiredOn')}</CustomFastText>
        <CustomFastText style={styles.ExpiredOn}>{expireBadgeDate}</CustomFastText>

        <CustomTouchableOpacity onPress={onPressStartExploring} style={styles.ButtonContainer}>
          <CustomFastText style={styles.ButtonText}>{translate('shuffled.exploreAvatars')}</CustomFastText>
        </CustomTouchableOpacity>
      </CustomView>
    </SwipeModal>
  )
})
