import React, { useState, useRef } from 'react'
import { CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { styles } from './poker-tv-series-group-top-banner.styles'
import { POKER_TV_TABS, shareSeriesGroupTemplate } from '@constants'
import { PokerTvSeriesGroupCarousal } from '../poker-tv-series-group-carousal'
import { PokerTvSeriesGroupVideoBanner } from '../poker-tv-series-group-video-banner'
import { colors, palette } from '@theme'
import { translate } from '@translate'
import { generateBranchObjectLink, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import RNShare from 'react-native-share'
import { useStores } from '@models'
import { convertNumberToCommasKLC, Logger, SNACKBAR_STATUS } from '@services'
import { Lotties } from '@assets'

interface PokerTvSeriesGroupTopBannerProps {
  defaultSubSeriesId?: number
  tab: string
  setIsSubseriesModalVisible: React.Dispatch<React.SetStateAction<boolean>>
  groupData: ObjectType | null
  groupId: number
  title: string
  groupType?: 'category' | 'player'| 'tag'
  selectedSeries: ObjectType | null
  shouldAutoPause: boolean
  hasLiked?: boolean
  totalLikeCount?: number
  fallbackShareLink?: string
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
  const {
    groupId,
    defaultSubSeriesId,
    tab,
    title = '',
    groupType = 'category',
    groupData,
    selectedSeries,
    setIsSubseriesModalVisible,
    shouldAutoPause,
    hasLiked = false,
    totalLikeCount = 0,
    fallbackShareLink = ''
  } = props

  const store = useStores()
  const { postPokerTvVideoLiked, selectedTab } = store.PokerTvStore
  const [isLiked, setIsLiked] = useState(hasLiked)
  const [showLikeLottie, setShowLikeLottie] = useState(false)
  const [likeCount, setLikeCount] = useState(totalLikeCount)
  const minimumLikeCount = store.AppStaticConfigStore.pokerTvConfig?.minimumLikeCount || 100
  const branchLinkRef = useRef<null|string>(null)

  const testId = `like-${selectedTab}-${groupType}`

  const videoCountText = `${groupData?.totalCount} posts`

  const onLikePress = async (): Promise<void> => {
    const type = groupType
    const hasLiked = !isLiked
    const id = groupId
    trackEventCleverTap(TRACK_EVENTS.LIKE_BUTTON_CLICKED, store?.AuthStore, {
      mapped_series_name: title || null,
      mapped_sub_series_name: null,
      video_name: null,
      hashtag: null,
      source: selectedTab,
      screen_group_type: groupType,
      screen_name: 'PokerTvSeriesGroup'
    })
    const videoLikedResponse = await postPokerTvVideoLiked(id, type, hasLiked)
    if (videoLikedResponse) {
      setLikeCount(videoLikedResponse?.likeCount)
      !isLiked && setShowLikeLottie(true)
      setIsLiked(!isLiked)
    }
  }

  const showSubseriesModal = (): void => {
    trackEventCleverTap(TRACK_EVENTS.SERIES_DROPDOWN_CLICKED, store.AuthStore, {
      series_name: selectedSeries?.title || '',
      series_id: selectedSeries?.id || ''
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
      from: selectedTab,
      defaultSeriesId: selectedSeries?.id as number,
      tab,
      defaultSubSeriesId: defaultSubSeriesId
    })
  }

  const getBranchData = async (): Promise<void> => {
    try {
      const webUrl = fallbackShareLink

      let customControlParams
      if (webUrl) {
        customControlParams = {
          $fallback_url: webUrl,
          $desktop_url: webUrl ?? translate('inviteAndEarn.branchShareReferDesktopUrl')
        }
      }

      const branchLinkData = await generateBranchObjectLink(
        shareSeriesGroupTemplate.shareTitle,
        shareSeriesGroupTemplate.shareTitle,
        referShareCustomMetadata,
        translate('inviteAndEarn.branchShareReferFeature'),
        translate('inviteAndEarn.branchShareReferGenericChannel'),
        translate('inviteAndEarn.branchShareReferCampaign'),
        translate('inviteAndEarn.branchShareReferDesktopUrl'),
        '',
        customControlParams
      )

      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    } catch (e) {
      console.log('Error', e)
    }
  }

  const logEvent = (): void => {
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
      Logger.log(e)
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
              <CustomText style={styles.VideoCountText}>{videoCountText}</CustomText>
            )}
          <CustomView style={styles.LikeShareParentContainer}>
            <CustomTouchableOpacity testID={testId} disabled={showLikeLottie} style={styles.LikeContainer} onPress={onLikePress}>
              {showLikeLottie && <CustomLottieView
                source={Lotties.PokerTvVideoLike}
                autoPlay={true}
                loop={false}
                style={styles.LikeLottie}
                onAnimationFinish={() => {
                  setShowLikeLottie(false)
                }}
              />}
              {/* Like image */}
              <Icon size={24} name= {isLiked ? 'heart' : 'unselected-like'} color={isLiked ? palette.redE1B : palette.white}/>
              {likeCount >= minimumLikeCount &&  <CustomText style={styles.LikeCountText}>{convertNumberToCommasKLC(likeCount, true, false, true, true, true)}</CustomText>}
            </CustomTouchableOpacity>
            <CustomTouchableOpacity debounceDelay={2000} testID='series-group-share' onPress={handleShare} style={styles.ShareView}>
              <Icon size={24} color={colors.palette.greyE9E} name="line-share" />
            </CustomTouchableOpacity>
          </CustomView>
        </CustomView>
      </CustomView>
    </CustomView>
  )
})
