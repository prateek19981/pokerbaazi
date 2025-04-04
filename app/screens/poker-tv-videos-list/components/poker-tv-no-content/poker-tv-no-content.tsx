import React from 'react'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { styles } from './poker-tv-no-content.styles'
import { getImage } from '@assets'
import { translate } from '@translate'

export const PokerTvNoContent: React.FC = () => (
  <CustomView style={styles.Container}>
    <CustomImage source ={getImage('ptv_no_content')} style={styles.BannerThumbnail} />
    <CustomFastText style={styles.Title}>{translate('pokerTv.noContentTitle')}</CustomFastText>
    <CustomFastText style={styles.Desc}>{translate('pokerTv.noContentDescription')}</CustomFastText>
  </CustomView>
)
