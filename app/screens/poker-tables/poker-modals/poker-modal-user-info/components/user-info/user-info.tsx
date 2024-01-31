import React, { memo } from 'react'
import { UserInfoProps } from './user-info.props'
import { CustomFastText, CustomImage, CustomTouchableOpacity, IconAvatar, ReanimatedCustomImage } from '@components'
import { styles } from './user-info.styles'
import { View } from 'react-native'
import { getAvatarIcon, images } from '@utils'
import { useStores } from '@models'
import { FadeInLeft, FlipInXUp } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { colors } from '@theme'

const VerifiedImage = images.image_blue_tick_verified
const ContextMenuActions: Array<ContextMenuAction> = [
  { title: "KYC verified", systemIcon: 'checkmark.seal.fill' },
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
  } = props

  return (
    <View style={styles.Container}>
      <View style={styles.UserAvatarInfoContainer}>
        <View style={styles.AvatarContainer}>
          <IconAvatar showRing={true} icon={getAvatarIcon(avatarId, store)} style={styles.PlayerIconStyle} />
          {!isOpponent
            ? <CustomTouchableOpacity style={styles.EditAvatarContainer} onPress={onEditAvatar}>
                <CustomImage source={images['image_edit_avatar']} style={styles.EditAvatar} />
              </CustomTouchableOpacity>
            : null
          }
        </View>
        <View style={styles.UserInfoContainer}>
          <View style={styles.UsernameContainer}>
            <CustomFastText style={styles.UserDetailText}>{username}</CustomFastText>
            <CustomTouchableOpacity onPress={onRunMeterPress} style={styles.RunMeterImageContainer}>
              {runMeterValue > -1
                ? <CustomImageContainer source={getRunMeterImage(runMeterValue)} style={styles.RunMeterImage} entering={Device.isIOS ? FlipInXUp.springify() : null} />
                : <View style={styles.RunMeterImage}/>
              }
            </CustomTouchableOpacity>
            <ContextMenu
              actions={ContextMenuActions}
              dropdownMenuMode={true}
              previewBackgroundColor={colors.palette.transparent}
            >
                {isKycComplete === 1 ? <CustomImageContainer source={VerifiedImage} style={styles.VerifiedImage} entering={Device.isIOS ? FadeInLeft : null} /> : null}
            </ContextMenu>
          </View>
          <View style={styles.StakesContainer}>
            <CustomFastText style={[styles.UserDetailText, styles.StakeText]}>{`₹${stake}`}</CustomFastText>
            <CustomFastText style={[styles.UserDetailText, styles.StakeInBBText]}>{`(${stakeInBB})`}</CustomFastText>
          </View>
        </View>
      </View>
      <View style={styles.LocationDeviceContainer}>
        <CustomFastText style={styles.UserDetailText}>{location}</CustomFastText>
        <CustomFastText style={styles.DeviceText}>{`Device: ${device}`}</CustomFastText>
      </View>
    </View>
  )
})
