import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { ReactElement } from 'react'
import { ViewStyle } from 'react-native'

import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon, PTActiveTargetItem } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './personalised-targets-home-screen-tile-v2.styles'

interface PersonalisedTargetsHomeScreenTileProps {
  HeaderComponent: ReactElement
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement | null
  PlotlineWidgetBottom: ReactElement | null
}

export const PersonalisedTargetsHomeScreenTileV2 = observer((props: PersonalisedTargetsHomeScreenTileProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props

  const navigation = useNavigation()
  const store = useStores()

  const { activeTargets = [] } = store.PersonalisedTargetStoreV2

  const onPressViewAllTargets = () => {
    navigation.navigate('PersonalisedTargetV2')
  }

  if (activeTargets.length) {
    return (
      <>
        {PlotlineWidgetTop}
        <CustomView style={styles.Container}>
          <CustomImage source={getImage('image_pt_home_screen_tile_bg')} style={styles.BackgroundImage} resizeMode={'stretch'} />
          <CustomView style={styles.HeaderContainer}>
            <CustomImage source={getImage('image_target_illustration')} style={styles.PtImage} resizeMode={'contain'} />
            <CustomText style={styles.HeaderText}>{'Achieve Missions & Earn Rewards'}</CustomText>
          </CustomView>
          <PTActiveTargetItem targetData={activeTargets[0]} containerStyle={styles.ItemContainer} />
          <CustomTouchableOpacity style={styles.AllTargetsButton} onPress={onPressViewAllTargets}>
            <CustomText style={styles.AllTargetsText}>{'View all Missions'}</CustomText>
            <Icon name={'table-arrow-up'} size={10} color={colors.palette.greyE9E} style={styles.RightIcon} />
          </CustomTouchableOpacity>
        </CustomView>
        {PlotlineWidgetBottom}
      </>
    )
  }

  return null
})
