import React, { useRef } from 'react'

import { CustomImage, CustomPressable, CustomText, CustomView, Icon, NudgeV2 } from '@components'
import { colors } from '@theme'

import { styles } from './account-blocked-nudge.style'
import { getImage } from '@assets'
import { deeplinkNavigate, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { StoreRef, useStores } from '@models'

const ViewButton = ({ onPress }): React.JSX.Element => (
  <CustomPressable onPress={onPress} style={styles.ViewButtonContainer}>
    <CustomText style={styles.HelpText}>Help</CustomText>
    <Icon name={'more-arrow'} size={12} color={colors.palette.greyA6A} style={styles.MoreIcon}/>
  </CustomPressable>
)

const leftComponent = (): React.JSX.Element => (
  <CustomView style={styles.RightContainer}>
    <CustomImage source={getImage('warning')} style={styles.WarningIcon} />
    <CustomText style={styles.Text}>Your account is blocked</CustomText>
  </CustomView>
)

export const AccountBlockedNudge: React.FC = () => {
  const store = useStores()
  const onContainerPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.BLOCKED_USERS_HELP_CLICKED, StoreRef.store.AuthStore, {source: store.NavigationState.currentRouteName || ''})
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }

  const ActionComponent = useRef(() => <ViewButton onPress={onContainerPress} />).current

  return (
    <NudgeV2
      showActionItem
      title={''}
      carousalVisible
      onClose={() => {}}
      containerStyle={styles.NudgeContainer}
      showDismissIcon={false}
      ActionComponent={ActionComponent}
      actionText={''}
      LeftIconComponent={leftComponent}
    />
  )
}
