import React from 'react'
import { VideoBannerInterface } from './mid-video-banner-props'
import { MidBannerYT } from './mid-video-banner-yt'
import { MidBannerDefault } from './mid-video-banner-default'

export const MidBanner: React.FC<VideoBannerInterface> = (props) => {
  const BannerComponent = props.isYtVideo ? MidBannerYT : MidBannerDefault
  return <BannerComponent {...props} />
}
