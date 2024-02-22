import React, { memo } from 'react'
import { UserInfoProps } from './user-info.props'
import { CustomFastText, CustomImage, CustomTouchableOpacity, IconAvatar, ReanimatedCustomImage } from '@components'
import { styles } from './user-info.styles'
import { View } from 'react-native'
import { getAvatarIcon, getSuperScript, images } from '@utils'
import { useStores } from '@models'
import { FadeInLeft, FlipInXUp } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { colors } from '@theme'

const VerifiedImage = images.image_blue_tick_verified
const ContextMenuActionsKYC: Array<ContextMenuAction> = [
  { title: "KYC verified", systemIcon: 'checkmark.seal.fill' },
]

const ContextMenuActionsDeviceMobile: Array<ContextMenuAction> = [
  { title: "Playing from phone", systemIcon: 'iphone' },
]

const ContextMenuActionsDeviceDesktop: Array<ContextMenuAction> = [
  { title: "Playing from PC", systemIcon: 'macbook' },
]

const runMeterValues = [0.333, 0.667, 1, 1.333, 1.667]

const getRunMeterImage = (value: number) => {

  if (value === -1) {
    return undefined
  }

  const closest = runMeterValues.reduce((prev, curr) => {
    return (Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev)
  })

  switch (closest) {
    case runMeterValues[0]:
      return images.image_run_meter_very_cold
    case runMeterValues[1]:
      return images.image_run_meter_cold
    case runMeterValues[3]:
      return images.image_run_meter_hot
    case runMeterValues[4]:
      return images.image_run_meter_very_hot
    default:
      return images.image_run_meter_neutral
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

const CustomImageContainer = Device.isIOS ? ReanimatedCustomImage : CustomImage

export const UserInfo = memo((props: UserInfoProps) => {

  const store = useStores()

  const {
    onEditAvatar,
    onRunMeterPress,
    isOpponent = false,
    username = '',
    location = '',
    isKycComplete = 0,
    stake = '',
    stakeInBB = '',
    device = '',
    avatarId = 0,
    runMeterValue = 1,
    lbRank = 0
  } = props

  const isDesktop = ['pc', 'desktop'].includes(device.toLowerCase())

  const lbRankImage = getLbRankImage(lbRank)
  const showLbRank = [1, 2, 3].includes(lbRank) && lbRankImage
  const rankText = showLbRank ? getSuperScript(lbRank) : ''

  const ContextMenuActionsLB: Array<ContextMenuAction> = showLbRank ? [
    { title: `Running ${lbRank}${rankText} in Leaderboard`, systemIcon: 'trophy.circle.fill' },
  ] : undefined

  return (
    <View style={styles.Container}>
      <View style={styles.UserAvatarInfoContainer}>
        <CustomTouchableOpacity style={styles.AvatarContainer} activeOpacity={isOpponent ? 1 : 0.6} onPress={!isOpponent ? onEditAvatar : undefined}>
          <IconAvatar showRing={true} icon={getAvatarIcon(avatarId, store)} style={styles.PlayerIconStyle} />
          {!isOpponent
            ? <View style={styles.EditAvatarContainer}>
                <CustomImage source={images['image_edit_avatar']} style={styles.EditAvatar} />
              </View>
            : null
          }
        </CustomTouchableOpacity>
        <View style={styles.UserInfoContainer}>
          <View style={styles.UsernameContainer}>
            <CustomFastText style={styles.UserDetailText}>{username}</CustomFastText>
            <CustomTouchableOpacity onPress={onRunMeterPress} style={styles.RunMeterImageContainer}>
              {runMeterValue > -1
                ? <CustomImageContainer source={getRunMeterImage(runMeterValue)} style={styles.BadgeImage} entering={Device.isIOS ? FlipInXUp.springify() : null} />
                : <View style={styles.BadgeImage} />
              }
            </CustomTouchableOpacity>
            {isKycComplete === 1
              ? <ContextMenu actions={ContextMenuActionsKYC} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent}>
                <CustomImageContainer source={VerifiedImage} style={styles.BadgeImage} entering={Device.isIOS ? FadeInLeft : null} />
              </ContextMenu>
              : null
            }
            {showLbRank
              ? <ContextMenu actions={ContextMenuActionsLB} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent}>
                <CustomImageContainer source={images[lbRankImage]} style={styles.BadgeImage} entering={Device.isIOS ? FadeInLeft : null} />
              </ContextMenu>
              : null
            }
          </View>
          <View style={styles.StakesContainer}>
            <CustomFastText style={[styles.UserDetailText, styles.StakeText]}>{`₹${stake}`}</CustomFastText>
            <CustomFastText style={[styles.UserDetailText, styles.StakeInBBText]}>{`(${stakeInBB})`}</CustomFastText>
          </View>
        </View>
      </View>
      <View style={styles.LocationDeviceContainer}>
        <CustomFastText style={[styles.UserDetailText, styles.UserLocationText]} numberOfLines={1} ellipsizeMode={'tail'}>{location}</CustomFastText>
        <ContextMenu actions={isDesktop ? ContextMenuActionsDeviceDesktop : ContextMenuActionsDeviceMobile} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent}>
          <CustomImage source={isDesktop ? images.image_device_pc_icon : images.image_device_mobile_icon} style={styles.DeviceImage} resizeMode={'contain'} />
        </ContextMenu>
      </View>
    </View>
  )
})
