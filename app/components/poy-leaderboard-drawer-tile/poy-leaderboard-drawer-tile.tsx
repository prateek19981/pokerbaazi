import { getImage } from '@assets'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { FC, useRef } from 'react'
import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomTouchableOpacity,
  CustomView
} from '../custom-native-components'
import { CustomPlotlineWidget } from '../custom-plotline-widget'
import { Icon } from '../icon'
import { makeStyles } from './poy-leaderboard-drawer-tile.style'
import { Device } from '@utils'

interface IPoyLeaderboardDrawerTileProps {
  onNavigateToScreen: () => void
}

export const PoyLeaderboardDrawerTile: FC<IPoyLeaderboardDrawerTileProps> = observer((props) => {
  const { onNavigateToScreen } = props
  const { colors } = useTheme()
  const navigation = useNavigation()

  const styles = makeStyles(colors)
  const store = useStores()
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { entryPoints } = poyLeaderboardConfig
  const currentUser = store.PoyLeaderboardStore.currentUser
  const { rank, points } = currentUser || {}
  const aicMemberData = store.AICStore.aicMemberData
  const isAicMember = aicMemberData?.aicActiveMember

  const onHeaderPress = useRef(() => {
    onNavigateToScreen()
    setTimeout(() => {
      navigation.navigate('PoyLeaderboardInfo')
    }, 500)
  }).current

  const onViewDetailPress = useRef(() => {
    onNavigateToScreen()
    setTimeout(() => {
      navigation.navigate('PoyLeaderboard')
    }, 500)
  }).current

  return (
    Device.isFull ?
      <>
        <CustomPlotlineWidget testID={'lobby_drawer_poy_top'} />
        <CustomView style={[styles.PoyLeaderboardRankContainer, isAicMember && styles.TransparentBackground]}>
          <CustomView style={[styles.PoyLeaderboardContainer, isAicMember && styles.TransparentBackground]}>
            {rank
              ? (
                <CustomView>
                  <CustomView style={styles.TopContainer}>
                    <CustomTouchableOpacity style={styles.FlexRow} onPress={onHeaderPress}>
                      <CustomFastText style={styles.HeaderText}>{entryPoints?.title}</CustomFastText>
                      <CustomView style={styles.Circle}>
                        <Icon name={'more-arrow'} size={8} color={colors.palette.white} />
                      </CustomView>
                    </CustomTouchableOpacity>
                    <CustomImageBackground style={styles.RankContainer} source={getImage('image_rank_drawer_bg')} contentFit={'stretch'}>
                      <CustomFastText style={styles.RankChangeValue}>{rank}</CustomFastText>
                      <CustomView style={[styles.FlexRow, styles.RankBottomContainer]}>
                        <CustomFastText style={styles.RankText}>{entryPoints?.rankTitle}</CustomFastText>
                      </CustomView>
                    </CustomImageBackground>
                  </CustomView>
                  <CustomTouchableOpacity style={styles.BottomContainer} onPress={onViewDetailPress}>
                    <CustomView style={styles.FlexRow}>
                      <CustomFastText style={styles.PointsText}>{entryPoints?.pointTitle}</CustomFastText>
                      <CustomFastText style={styles.PointsValue}>{points}</CustomFastText>
                    </CustomView>
                    <CustomView style={styles.FlexRow}>
                      <CustomFastText style={styles.PointsText}>{entryPoints?.viewCta}</CustomFastText>
                      <Icon name={'more-arrow'} size={8} color={colors.palette.white} />
                    </CustomView>
                  </CustomTouchableOpacity>
                </CustomView>
              )
              : (
                <CustomView>
                  <CustomTouchableOpacity style={styles.NoRankContainer} onPress={onViewDetailPress}>
                    <CustomImage source={getImage('poy-image')} style={styles.NoRankImage} />
                    <CustomFastText style={styles.HeaderText}>{entryPoints?.noRankTitle}</CustomFastText>
                    <CustomView style={styles.BackCircle}>
                      <Icon name={'more-arrow'} size={8} color={colors.palette.white} />
                    </CustomView>
                  </CustomTouchableOpacity>
                </CustomView>
              )}
          </CustomView>
          {!rank ? <CustomFastText style={styles.NoRankDesc}>{entryPoints?.noRankMessage}</CustomFastText> : null}
        </CustomView>
        <CustomPlotlineWidget testID={'lobby_drawer_poy_bottom'} />
      </>
      : null
  )
})
