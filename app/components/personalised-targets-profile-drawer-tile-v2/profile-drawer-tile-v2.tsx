import React from 'react'

import { CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import { observer } from 'mobx-react-lite'
import { makeStyles } from './profile-drawer-tile-v2.styles'

export const ProfileDrawerTileV2 = observer(({ onPress }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const { hasTargets = false } = store.PersonalisedTargetStoreV2

  return Device.isFull && hasTargets ?
    (<CustomTouchableOpacity style={styles.PersonalisedTileContainer} onPress={onPress}>
      <CustomLinearGradient useAngle={true} angle={90} colors={[colors.palette.blueCD, colors.palette.blue67]} style={styles.PersonalisedTileBackground}>
        <CustomImage source={getImage('image_profile_drawer_bg')} style={styles.BackgroundImage} resizeMode={'stretch'} />
        <CustomImage source={getImage('image_target_illustration')} contentFit={'contain'} style={styles.TargetIcon} />
        <CustomView style={styles.TextContainer}>
          <CustomText style={styles.HeaderText}>{'My Missions'}</CustomText>
          <CustomView style={styles.RowCenter}>
            <CustomText style={styles.DescriptionText}>{'Achieve Missions & Earn Rewards'}</CustomText>
            <Icon name={'table-arrow-up'} size={8} color={colors.palette.greyE9E} style={styles.RightIcon} />
          </CustomView>
        </CustomView>
      </CustomLinearGradient>
    </CustomTouchableOpacity>
    )
    : null
})
