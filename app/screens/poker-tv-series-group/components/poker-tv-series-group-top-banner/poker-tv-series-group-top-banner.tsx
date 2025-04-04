import React, { useState, useRef } from 'react'
import  Animated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { styles } from './poker-tv-series-group-top-banner.styles'
import { POKER_TV_TABS, shareSeriesGroupTemplate } from '@constants'
import { PokerTvSeriesGroupCarousal } from '../poker-tv-series-group-carousal'
import { PokerTvSeriesGroupVideoBanner } from '../poker-tv-series-group-video-banner'
import { colors } from '@theme'
import { translate } from '@translate'
import { generateBranchObjectLink, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import RNShare from 'react-native-share'
import { useStores } from '@models'
import { SNACKBAR_STATUS } from '@services'

interface PokerTvSeriesGroupTopBannerProps {
  setIsSubseriesModalVisible: React.Dispatch<React.SetStateAction<boolean>>
  groupData: ObjectType | null
  groupId: number
  title: string
  groupType?: 'category' | 'player'| 'tag'
  selectedSeries: ObjectType | null
  updateRoute: (data: ObjectType, index: number) => void
  shouldAutoPause: boolean
}

const TopBanners: React.FC<{ logParams: ObjectType; testID: string; videoUrl: string;thumbnailUrl: string; bannerImages: ObjectType[]; shouldAutoPause: boolean }> = (props) => {
  const { thumbnailUrl = '', videoUrl = '', bannerImages = [], logParams = {}, shouldAutoPause = false } = props
  if (videoUrl) {
    return <PokerTvSeriesGroupVideoBanner logParams={logParams} testID={props.testID} thumbnailUri={thumbnailUrl} videoUri={videoUrl} shouldAutoPause={shouldAutoPause} />
  }
  if (props?.bannerImages) {
    return <PokerTvSeriesGroupCarousal tab={POKER_TV_TABS.pokerTv.name} banners={bannerImages} />
  }
  return null
}

export const PokerTvSeriesGroupTopBanner: React.FunctionComponent<PokerTvSeriesGroupTopBannerProps> = React.memo((props) => {
  const { groupId, title = '', groupType = 'category', groupData, selectedSeries, setIsSubseriesModalVisible, shouldAutoPause } = props

  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  const [measuredHeight, setMeasuredHeight] = useState<number | null>(null)
  const branchLinkRef = useRef<null|string>(null)

  const videoCount = `${groupData?.totalCount} posts`

  const showSubseriesModal = (): void => {
    trackEventCleverTap(TRACK_EVENTS.SERIES_DROPDOWN_CLICKED, store.AuthStore, {
      series_name: selectedSeries?.title || '',
      series_id: selectedSeries?.id || ''
      // sub_series_name is not available, videos_name not possible, shorts_name not possible, screen_name always same.
    })
    setIsSubseriesModalVisible(true)
  }

  const referShareCustomMetadata = {
    redirection_type: REDIRECTION_TYPE.SCREEN,
    redirection_url: 'PokerTvSeriesGroup',

    extra_params: JSON.stringify({
      groupId: groupId,
      title: title,
      groupType,
      from: selectedTab
    })
  }

  const getBranchData = async (): Promise<void> => {
    if (!branchLinkRef.current) {
      try {
        const branchLinkData = await generateBranchObjectLink(
          shareSeriesGroupTemplate.shareTitle,
          shareSeriesGroupTemplate.shareTitle,
          referShareCustomMetadata,
          translate('inviteAndEarn.branchShareReferFeature'),
          translate('inviteAndEarn.branchShareReferGenericChannel'),
          translate('inviteAndEarn.branchShareReferCampaign'),
          translate('inviteAndEarn.branchShareReferDesktopUrl')
        )
        if (branchLinkData.url) {
          branchLinkRef.current = branchLinkData.url
        }
      } catch (e) {
        console.log('Error', e)
      }
    }
  }

  const logEvent = () => {
    switch (groupType) {
      case 'category':
        trackEventCleverTap(TRACK_EVENTS.CATEGORY_SHARED, store.AuthStore, {
          type: 'category',
          category_name: title,
          id: groupId
        })
        break
      case 'player':
        trackEventCleverTap(TRACK_EVENTS.PLAYER_SHARED, store.AuthStore, {
          type: 'player',
          player_name: title,
          id: groupId
        })
        break
      case 'tag':
        trackEventCleverTap(TRACK_EVENTS.TAG_SHARED, store.AuthStore, {
          type: 'tag',
          tag_name: title,
          id: groupId
        })
        break
      default: break
    }
  }

  const handleShare = async (): Promise<void> => {
    await getBranchData()
    const shareOptions = {
      title: shareSeriesGroupTemplate.shareTitle,
      message: shareSeriesGroupTemplate.shareMessage.replace('__VIDEO_TITLE__', title).replace('__LINK__', branchLinkRef.current),
      failOnCancel: false
    }
    try {
      const response = await RNShare.open(shareOptions)
      if (response?.success) {
        logEvent()
      }
    } catch (e) {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'pokerTv.errorSharing'
      })
    }
  }

  if (!groupId) {
    return null
  }

  return (
    <CustomView testID={`series-group-${groupType}-full-header`}>
      <CustomView testID={`series-group-${groupType}-top-banner-container`}>
        <TopBanners
          testID={`series-group-${groupType}-top-banner-video`}
          videoUrl={groupData?.videoUrl as string}
          thumbnailUrl={groupData?.thumbnailUrl as string}
          bannerImages={groupData?.banners}
          logParams={{
            groupId: groupId,
            groupType: groupType,
            name: title,
            source: 'PokerTvSeriesGroup'
          }}
          shouldAutoPause={shouldAutoPause}
        />
      </CustomView>

      <CustomView style={styles.DescriptionContainer}>
        <CustomText style={styles.HeaderText}>{title || (groupData?.name as string)}</CustomText>
        {groupData?.description ?  <CustomText style={styles.DescriptionText}>{groupData?.description as string}</CustomText> : null}
        <CustomView style={styles.SeriesSelectionContainer}>
          {groupData?.series && groupData?.series?.length > 0 && groupType === 'category' ?
            <CustomTouchableOpacity onPress={showSubseriesModal} style={styles.SeriesSelection}>
              <CustomText style={styles.SeriesSelectionText}>{selectedSeries?.title as string || ''}</CustomText>
              <Icon
                size={16}
                color={colors.palette.greyE9E}
                name="ios-arrow-forward"
                style={styles.ArrowDownIcon}
              />
            </CustomTouchableOpacity>
            : (
              <CustomText style={styles.VideoCountText}>{videoCount}</CustomText>
            )}
          <CustomTouchableOpacity testID='series-group-share' onPress={handleShare} style={styles.SeriesSelection}>
            <Icon size={24} color={colors.palette.greyE9E} name="line-share" />
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </CustomView>
  )
})
