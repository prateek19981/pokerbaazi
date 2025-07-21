import React, { memo } from 'react'
import { ProgressProps, ResultCardProps } from '../../poker-tv-discover-results.props'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './result-card.styles'
import { getImage, SVGS } from '@assets'
import { ViewProps } from 'react-native'

const Progress: React.FC<ProgressProps> = memo(({ progressValue = 0, showProgress = false }) => {
  const progressWidth = {
    width: `${progressValue}%`
  } as ViewProps
  if (!showProgress || !progressValue) {
    return <></>
  }
  return (
    <CustomView style={styles.TotalProgress}>
      <CustomView style={[styles.CurrentProgress, progressWidth]} />
    </CustomView>
  )
})

export const ResultCardVideo: React.FC<ResultCardProps> = memo((props) => {
  const { item } = props
  const navigation = useNavigation()
  const store = useStores()
  const onPress = (): void => {
    navigation.dispatch(StackActions.push('PokerTvVideoDetails', {
      video: { id: item?.id },
      subSeriesId: item?.subSeriesId,
      selectedTabSection: store?.PokerTvStore.selectedTab
    }))
  }
  return (
    <CustomTouchableOpacity style={styles.VideoCardContainer} onPress={onPress}>
      <CustomView style={styles.VideoThumbnailOuterContainer}>
        <CustomImage source={getImage('poker_tv_search_video_tag')} style={styles.VideoTag} />
        <CustomImageBackground source={{ uri: item?.thumbnailUrl }} style={styles.VideoThumbnailContainer}>
          <CustomView style={styles.PlayIconWrapper}>
            <SVGS.TvPlay height={18} width={18}/>
          </CustomView>
          <Progress showProgress={true} progressValue={item?.percentageCompleted} />
        </CustomImageBackground>
      </CustomView>
      <CustomView style={styles.VideoTextContainer}>
        <CustomFastText numberOfLines={2} style={styles.ResultCardTitle}>{item?.title}</CustomFastText>
      </CustomView>
    </CustomTouchableOpacity>
  )
})