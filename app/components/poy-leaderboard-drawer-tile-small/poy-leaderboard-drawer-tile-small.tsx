import { useStores } from '@models'
import { useTheme } from '@theme'
import React, { useRef } from 'react'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { Icon } from '../icon'
import { makeStyles } from './poy-leaderboard-drawer-tile-small.style'
import { Device } from '@utils'
import { UpDownArrow } from '../up-down-arrow'
import { useNavigation } from '@react-navigation/native'
import { getImage } from '@assets'

interface PoyLeaderboardDrawerSmallTileProps {
  onNavigateToScreen: () => void
}
export const PoyLeaderboardDrawerTileSmall: React.FC<PoyLeaderboardDrawerSmallTileProps> = (props) => {
  const { colors } = useTheme()
  const navigation = useNavigation()
  const styles = makeStyles(colors)
  const { onNavigateToScreen } = props
  const store = useStores()
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { entryPoints } = poyLeaderboardConfig
  const currentUser = store.PoyLeaderboardStore.currentUser
  const { rank, points, rankJump, scoreJump } = currentUser || {}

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

  if (Device.isFree) {
    return null
  }

  return (
    <CustomView style={styles.PoyLeaderboardRankContainer}>
      {rank
        ? (
          <CustomView style={styles.POYRankContainer}>
            <CustomTouchableOpacity style={styles.BottomContainer} onPress={onViewDetailPress}>
              <CustomView style={styles.RankedPOYImage}>
                <CustomImage source={getImage('poy-text-25')} style={styles.POYText} resizeMode="cover" />
              </CustomView>
              <Icon name={'ios-arrow-forward'} size={12} color={colors.palette.white} />
            </CustomTouchableOpacity>
            <CustomView style={styles.ScoresContainer}>
              <CustomView style={styles.ScoreBox}>
                <CustomView style={styles.LabelTextContainer}>
                  <CustomText style={styles.LabelText}>Rank</CustomText>
                  <UpDownArrow jumpValue={rankJump} contentStyle={styles.ArrowIcon}/>
                </CustomView>
                <CustomText style={styles.ValueText}>{rank}</CustomText>
              </CustomView>

              <CustomView style={styles.Divider} />

              <CustomView style={styles.ScoreBox}>
                <CustomView style={styles.LabelTextContainer}>
                  <CustomText style={styles.LabelText}>
                    Points
                  </CustomText>
                  <UpDownArrow jumpValue={scoreJump} contentStyle={styles.ArrowIcon}/>
                </CustomView>
                <CustomText style={styles.ValueText}>{points}</CustomText>
              </CustomView>
            </CustomView>
            <CustomTouchableOpacity style={styles.FlexRow} onPress={onHeaderPress}>
              <CustomText style={styles.ViewDetail}>Leaderboard</CustomText>
              <Icon name={'ios-arrow-forward'} size={12} color={colors.palette.white} />
            </CustomTouchableOpacity>
          </CustomView>
        )
        : (
          <CustomView style={styles.NoRankContentContainer}>
            <CustomImage source={getImage('poy-text-25')} style={styles.NoRankPOYImage} />
            <CustomTouchableOpacity style={styles.NoRankContainer} onPress={onViewDetailPress}>
              <CustomText numberOfLines={2} style={styles.HeaderText}>
                Player of the Year
              </CustomText>
              <Icon name={'ios-arrow-forward'} style={styles.ArrowContainer} size={12} color={colors.palette.white} />
            </CustomTouchableOpacity>
            <CustomText numberOfLines={2} style={styles.NoRankDesc}>
              {entryPoints?.noRankMessage}
            </CustomText>
          </CustomView>
        )}
    </CustomView>
  )
}
