import React from 'react'
import { observer } from 'mobx-react-lite'
import { Device } from '@baazi-games/rn-utils-device'

import { useStores } from '@models'
import { useTheme } from '@theme'

import { getImage } from '@assets'
import { makeStyles } from './personalised-targets-profile-drawer-tile-v2.styles'
import {
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomPressable,
  CustomView
} from '../custom-native-components'
import { Icon } from '@baazi-games/rn-icomoon'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { FadeIn } from 'react-native-reanimated'

interface ProfileDrawerTileV2Props {
  onPress: FunctionType
}

export const PersonalisedTargetsProfileDrawerTileV2 = observer(({ onPress }: ProfileDrawerTileV2Props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const { hasTargets = false } = store.PersonalisedTargetStoreV2

  return Device.isFull && hasTargets ?
    (
      <CustomPressable
        useRn={false}
        animationType={AnimationType.OPACITY}
        animated={true}
        entering={FadeIn}
        style={styles.PersonalisedTileContainer}
        onPress={onPress}
      >
        <CustomLinearGradient useAngle={true} angle={90} colors={[colors.palette.blueCD, colors.palette.blue67]} style={styles.PersonalisedTileBackground}>
          <CustomImage source={getImage('image_profile_drawer_bg')} style={styles.BackgroundImage} resizeMode={'stretch'} />
          <CustomImage source={getImage('image_target_illustration')} contentFit={'contain'} style={styles.TargetIcon} />
          <CustomView style={styles.TextContainer}>
            <CustomFastText style={styles.HeaderText}>{'My Missions'}</CustomFastText>
            <CustomFastText style={styles.DescriptionText}>{'Achieve Missions & Earn Rewards'}</CustomFastText>
          </CustomView>
          <Icon name={'table-arrow-up'} size={10} color={colors.palette.greyE9E} style={styles.RightIcon} />
        </CustomLinearGradient>
      </CustomPressable>
    )
    : null
})
