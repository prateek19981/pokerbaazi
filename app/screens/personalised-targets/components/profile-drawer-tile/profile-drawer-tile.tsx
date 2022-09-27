import React from 'react'
import { View, Text } from 'react-native'
import { CustomImage, CustomImageBackground, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { useTheme } from '@theme'
import { useNavigation } from '@react-navigation/native'
import {
  makeStyles
} from './profile-drawer-tile.styles'
import { useStores } from '@models'

export const ProfileDrawerTile = () => {
  const { colors, isDark } = useTheme()
  const navigation = useNavigation()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { personalisedTargets = {} } = store.UserStore
  const { hasActiveTargets = false, hasExpiredTargets = false } = personalisedTargets
  const onPressNavigate = () => {
    navigation.navigate('TargetSummary', { goBackRoute: null })
  }
  return (
    hasActiveTargets || hasExpiredTargets
      ? (<CustomTouchableOpacity style={styles.PersonalisedTileContainer} onPress={onPressNavigate}>
      <CustomImageBackground source={images['image_personalised_target']} resizeMode={'contain'} style={styles.PersonalisedTileBackground} >
        <View style={styles.TargetIconContainer}>
          <CustomImage source={images['image_target_icon']} resizeMode={'contain'} style={styles.TargetIcon}/>
        </View>
        <View>
          <Text style={styles.HeaderText}>CHECK ALL YOUR TARGETS</Text>
          <Text style={styles.DescriptionText}>Earn Coins and Win Prize</Text>
        </View>
        <CustomImage source={images['image_right_arrow_icon']} style={styles.RightArrowIcon}/>
      </CustomImageBackground>
    </CustomTouchableOpacity>) : null
  )
}
