import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './profile-drawer-tile.styles'

export const ProfileDrawerTile = () => {
  const { colors, isDark } = useTheme()
  const navigation = useNavigation()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { personalisedTargets = {} } = store.UserStore
  const { hasActiveTargets = false, hasExpiredTargets = false } = personalisedTargets

  const onPressNavigate = () => navigation.navigate('TargetSummary', { goBackRoute: null })

  return hasActiveTargets || hasExpiredTargets ? (
    <CustomTouchableOpacity style={styles.PersonalisedTileContainer} onPress={onPressNavigate}>
      <CustomImageBackground source={images['image_personalised_target']} resizeMode={'contain'} style={styles.PersonalisedTileBackground}>
        <View style={styles.TargetIconContainer}>
          <CustomImage source={images['image_target_icon']} resizeMode={'contain'} style={styles.TargetIcon} />
        </View>
        <View>
          <CustomText style={styles.HeaderText}>CHECK ALL YOUR TARGETS</CustomText>
          <CustomText style={styles.DescriptionText}>Earn Coins and Win Prize</CustomText>
        </View>
        <CustomImage source={images['image_right_arrow_icon']} style={styles.RightArrowIcon} />
      </CustomImageBackground>
    </CustomTouchableOpacity>
  ) : null
}
