import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './profile-drawer-tile.styles'
import { translate } from '@translate'
import { Device } from '@baazi-games/rn-utils-device'

export const ProfileDrawerTile = ({ onPress }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { personalisedTargets = {} } = store.UserStore
  const { hasActiveTargets = false, hasExpiredTargets = false } = personalisedTargets

  return Device.isFull && (hasActiveTargets || hasExpiredTargets) ? (
    <CustomTouchableOpacity style={styles.PersonalisedTileContainer} onPress={onPress}>
      <CustomImageBackground source={images['image_personalised_target']} resizeMode={'contain'} style={styles.PersonalisedTileBackground}>
        <View style={styles.TargetIconContainer}>
          <CustomImage source={images['image_target_icon']} resizeMode={'contain'} style={styles.TargetIcon} />
        </View>
        <View>
          <CustomText style={styles.HeaderText}>{translate(`personalisedTarget.profileTileHeader`)}</CustomText>
          <CustomText style={styles.DescriptionText}>{translate(`personalisedTarget.profileTileSubText`)}</CustomText>
        </View>
        <CustomImage source={images['image_right_arrow_icon']} style={styles.RightArrowIcon} />
      </CustomImageBackground>
    </CustomTouchableOpacity>
  ) : null
}
