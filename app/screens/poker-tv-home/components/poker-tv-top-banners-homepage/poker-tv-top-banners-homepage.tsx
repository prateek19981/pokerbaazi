import React from 'react'
import { POKER_TV_SECTIONS, POKER_TV_TABS } from '@constants'
import { VideoBanner } from '../video-banner'
import { PokerTvSeriesGroupCarousal } from './../../../poker-tv-series-group/components'

interface TopBannersProps {
  video: ObjectType
  bannerImages: ObjectType[]
  isTopBannerVisible: boolean
  logParams?: ObjectType
}

export const TopBanners: React.FC<TopBannersProps> = (props) => {
  if (props.video) {
    const { thumbnailUri, videoUri } = props.video || { thumbnailUri: '', videoUri: '' }
    return (
      <VideoBanner
        logParams={props?.logParams || {}}
        thumbnailUri={thumbnailUri as string}
        videoUri={videoUri as string}
        isTopBannerVisible={props.isTopBannerVisible}
        tab={POKER_TV_SECTIONS.pokerTv}
      />
    )
  }
  if (props.bannerImages) {
    return <PokerTvSeriesGroupCarousal tab={POKER_TV_TABS.pokerTv.name} banners={props?.bannerImages} isFromPokerHome={true} />
  }
  return null
}
