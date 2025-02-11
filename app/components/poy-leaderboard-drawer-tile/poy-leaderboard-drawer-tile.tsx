import { getImage } from '@assets'
import { useStores } from '@models'
import { useTheme } from '@theme'
import React from 'react'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { Icon } from '../icon'
import { makeStyles } from './poy-leaderboard-drawer-tile.style'
import { Device } from '@utils'

interface PoyLeaderboardDrawerTileProps {
  rank: number
  points: number
  rankJump: number
  scoreJump: number
  onPressViewDetail: FunctionType
  leaderboardNavigation: FunctionType
  isAicMember: boolean
}
export const PoyLeaderboardDrawerTile: React.FC<PoyLeaderboardDrawerTileProps> = (props: PoyLeaderboardDrawerTileProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { rank, points, onPressViewDetail, leaderboardNavigation, isAicMember } = props
  const store = useStores()
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { entryPoints } = poyLeaderboardConfig

  return (
    !Device.isFree ?
      <CustomView style={[styles.PoyLeaderboardRankContainer, isAicMember && styles.TransparentBackground]}>
        <CustomView style={[styles.PoyLeaderboardContainer, isAicMember && styles.TransparentBackground]}>
          {rank
            ? (
              <CustomView>
                <CustomView style={styles.TopContainer}>
                  <CustomTouchableOpacity style={styles.FlexRow} onPress={leaderboardNavigation}>
                    <CustomText style={styles.HeaderText}>{entryPoints?.title}</CustomText>
                    <CustomView style={styles.Circle}>
                      <Icon name={'more-arrow'} size={8} color={colors.palette.white} />
                    </CustomView>
                  </CustomTouchableOpacity>
                  <CustomImageBackground style={styles.RankContainer} source={getImage('image_rank_drawer_bg')} contentFit={'stretch'}>
                    <CustomText style={styles.RankChangeValue}>{rank}</CustomText>
                    <CustomView style={[styles.FlexRow, styles.RankBottomContainer]}>
                      <CustomText style={styles.RankText}>{entryPoints?.rankTitle}</CustomText>
                    </CustomView>
                  </CustomImageBackground>
                </CustomView>
                <CustomTouchableOpacity style={styles.BottomContainer} onPress={onPressViewDetail}>
                  <CustomView style={styles.FlexRow}>
                    <CustomText style={styles.PointsText}>{entryPoints?.pointTitle}</CustomText>
                    <CustomText style={styles.PointsValue}>{points}</CustomText>
                  </CustomView>
                  <CustomView style={styles.FlexRow}>
                    <CustomText style={styles.ViewDetail}>{entryPoints?.viewCta}</CustomText>
                    <Icon name={'more-arrow'} size={8} color={colors.palette.white} />
                  </CustomView>
                </CustomTouchableOpacity>
              </CustomView>
            )
            : (
              <CustomView>
                <CustomTouchableOpacity style={styles.NoRankContainer} onPress={onPressViewDetail}>
                  <CustomImage source={getImage('poy-image')} style={styles.NoRankImage} />
                  <CustomText style={styles.HeaderText}>{entryPoints?.noRankTitle}</CustomText>
                  <CustomView style={styles.BackCircle}>
                    <Icon name={'more-arrow'} size={8} color={colors.palette.white} />
                  </CustomView>
                </CustomTouchableOpacity>
              </CustomView>
            )}
        </CustomView>
        {!rank ? <CustomText style={styles.NoRankDesc}>{entryPoints?.noRankMessage}</CustomText> : null}
      </CustomView>
      : null
  )
}
