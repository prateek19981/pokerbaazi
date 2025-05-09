import { useTheme } from '@theme'
import React from 'react'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { Icon } from '../icon'
import { makeStyles } from './trophy-cabinet-drawer-tile.styles'
import { Device } from '@utils'
import { getImage } from '@assets'

interface PoyLeaderboardDrawerTileProps {
  hasArrangedTrophies: boolean
  isAicMember: boolean
  onPressCabinet: FunctionType
}
export const TrophyCabinetDrawerTileSmall: React.FC<PoyLeaderboardDrawerTileProps> = (props: PoyLeaderboardDrawerTileProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { hasArrangedTrophies, isAicMember, onPressCabinet } = props

  if (Device.isFree) {
    return null
  }

  return (
    <CustomView style={styles.CabinetIngressContainer}>
      <CustomView style={styles.BottomContainer} >
        <CustomView style={styles.CabinetTextImageContainer}>
          <CustomImage source={getImage('trophy_cabinet_text')} style={styles.TrophyTextImage}  resizeMode="cover" />
        </CustomView>
      </CustomView>
      <CustomView style={styles.ImageContainer}>
        <CustomImage source={getImage('trophy_cabinet_drawer_ingress')} style={styles.CabinetImage} resizeMode={'cover'} />
        <CustomText style={styles.VictoryText}>{'Your\nVictories'}</CustomText>
      </CustomView>
      <CustomTouchableOpacity style={styles.FlexRow} onPress={onPressCabinet}>
        <CustomText style={styles.ViewDetail}>{hasArrangedTrophies ? 'Visit Cabinet' : 'Setup Now'}</CustomText>
        <Icon name={'ios-arrow-forward'} size={12} color={colors.palette.white} />
      </CustomTouchableOpacity>
    </CustomView>
  )
}
