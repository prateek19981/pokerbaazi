import React, { memo } from 'react'
import { CustomFastText, CustomImage, CustomTouchableOpacity, IconAvatar, ReanimatedCustomImage } from '@components'
import { styles } from './user-info.styles'
import { View } from 'react-native'
import { getSuperScript, images } from '@utils'
import { useStores } from '@models'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { colors } from '@theme'
import { getAvatarIcon, getImage } from '@assets'
import { FlipInXUp, ZoomIn } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'
import { ACTIVE_AVATAR } from '@constants'
import { PlayerInfoData } from '../../poker-modal-user-info.props'

const VerifiedImage = images.image_blue_tick_verified
const ContextMenuActionsKYC: Array<ContextMenuAction> = [
  { title: 'KYC verified', systemIcon: 'checkmark.seal.fill' }
]

const runMeterValues = [0.333, 0.667, 1, 1.333, 1.667]

const getRunMeterImage = (value: number) => {

  if (value === -1) {
    return undefined
  }

  const closest = runMeterValues.reduce((prev, curr) => (Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev))

  switch (closest) {
    case runMeterValues[0]:
      return getImage('bbc_very_cold')
    case runMeterValues[1]:
      return getImage('bbc_cold')
    case runMeterValues[3]:
      return getImage('bbc_hot')
    case runMeterValues[4]:
      return getImage('bbc_very_hot')
    default:
      return getImage('bbc_neutral')
  }
}

export const getLbRankImage = (lbRank = 0) => {
  switch (lbRank) {
    case 1:
      return 'image_info_lb_rank_1'
    case 2:
      return 'image_info_lb_rank_2'
    case 3:
      return 'image_info_lb_rank_3'
    default:
      return null
  }
}

interface UserInfoProps {
  onEditAvatar: FunctionType
  onRunMeterPress: FunctionType
  playerInfoModalData: PlayerInfoData
}

export const UserInfo = memo((props: UserInfoProps) => {

  const store = useStores()

  const {
    onEditAvatar,
    onRunMeterPress,
    playerInfoModalData
  } = props

  const {
    isOpponent = false,
    username = '',
    location = '',
    isKycComplete = 0,
    stake = '',
    stakeInBB = '',
    device = '',
    avatarId = 0,
    // runMeterValue = 1,
    activeAvatar = ACTIVE_AVATAR.INTERNAL,
    avatarExternalImage = '',
    runMeterValue = 1,
    lbRank = 0,
    isOFC = false
  } = playerInfoModalData || {}

  const displayUsername = username.substring(0, 15)
  const lbRankImage = getLbRankImage(lbRank)
  const showLbRank = !isOFC && [1, 2, 3].includes(lbRank) && lbRankImage
  const rankText = showLbRank ? getSuperScript(lbRank) : ''

  const ContextMenuActionsLB: Array<ContextMenuAction> = showLbRank
    ? [
      { title: `Running ${lbRank}${rankText} in Leaderboard`, systemIcon: 'trophy.circle.fill' }
    ]
    : undefined

  return (
    <View style={styles.Container}>
      <View style={styles.UserAvatarInfoContainer}>
        <CustomTouchableOpacity
          style={styles.AvatarContainer}
          activeOpacity={isOpponent ? 1 : 0.6}
          onPress={!isOpponent ? onEditAvatar : undefined}
        >
          <IconAvatar showRing={true} icon={getAvatarIcon(avatarId)} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} style={styles.PlayerIconStyle} />
          {!isOpponent
            ? (
              <View style={styles.EditAvatarContainer}>
                <CustomImage source={images.image_edit_avatar} style={styles.EditAvatar} />
              </View>
            )
            : null}
        </CustomTouchableOpacity>
        <View style={styles.UserInfoContainer}>
          <View style={styles.UsernameContainer}>
            <CustomFastText style={styles.UserDetailText}>{displayUsername}</CustomFastText>
            {isOFC
              ? null
              : (
                <CustomTouchableOpacity onPress={onRunMeterPress} style={styles.RunMeterImageContainer}>
                  {runMeterValue > -1
                    ? (
                      <ReanimatedCustomImage
                        source={getRunMeterImage(runMeterValue)}
                        style={styles.BadgeImage}
                        entering={Device.isIOS ? FlipInXUp : ZoomIn}
                      />
                    )
                    : (
                      <View style={styles.BadgeImage} />
                    )}
                </CustomTouchableOpacity>
              )}
            {isKycComplete === 1
              ? (
                <ContextMenu actions={ContextMenuActionsKYC} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent}>
                  <CustomImage source={VerifiedImage} style={styles.BadgeImage} />
                </ContextMenu>
              )
              : null}
            {showLbRank
              ? (
                <ContextMenu actions={ContextMenuActionsLB} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent}>
                  <CustomImage source={images[lbRankImage]} style={styles.BadgeImage} />
                </ContextMenu>
              )
              : null}
          </View>
          <View style={styles.StakesContainer}>
            <CustomFastText style={[styles.UserDetailText, styles.StakeText]}>{`₹${stake}`}</CustomFastText>
            {isOFC ? null : <CustomFastText style={[styles.UserDetailText, styles.StakeInBBText]}>{`(${stakeInBB})`}</CustomFastText>}
          </View>
        </View>
      </View>
      <View style={styles.LocationDeviceContainer}>
        <CustomFastText style={[styles.UserDetailText, styles.UserLocationText]} numberOfLines={1} ellipsizeMode={'tail'}>
          {location}
        </CustomFastText>
        <CustomFastText style={styles.DeviceText}>{`Device: ${device}`}</CustomFastText>
      </View>
    </View>
  )
})
