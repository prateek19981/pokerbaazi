import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { deeplinkNavigate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React from 'react'
import { makeStyles } from './nps-for-more-update.styles'
import { useStores } from '@models'

interface NpsForMoreUpdateProps {
  npsForMoreData: {
    subTile: string
    iconImageUri: string
    bgImageUri: string
    title: string
    sectionRedirection: Promise<void>
    bgColor: 'string'
  }
  sectionTitle: string
}

export const NpsForMoreUpdate: React.FC<NpsForMoreUpdateProps> = ({ npsForMoreData, sectionTitle }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const onPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.NPS_DURING_CTA_CLICKED, store.AuthStore, {
      banner_name: sectionTitle,
      cta: sectionTitle
    })
    npsForMoreData?.sectionRedirection && deeplinkNavigate(npsForMoreData?.sectionRedirection)
  }

  return (
    <CustomView style={styles.InstagramView}>
      <CustomView style={styles.InstagramViewTitle}>
        <CustomImage style={styles.InstagramViewBg} source={getImage('image_nps_more-section-arrow')} />
        <CustomText style={styles.InstagramViewTitleText}>{sectionTitle}</CustomText>
        <CustomImage
          style={[styles.InstagramViewBg, styles.InstagramViewBg2]}
          source={getImage('image_nps_more-section-arrow')}
        />
      </CustomView>
      <CustomTouchableOpacity  onPress={onPress} style={styles.InstagramViewAction}>
        <CustomImage style={styles.InstagramIcon} source={getImage('image_nps_more-section-instagram')} />
        <CustomText style={styles.InstagramTitle}>{npsForMoreData.title}</CustomText>

        <CustomView style={styles.InstagramViewActionArrow}>
          <Icon name={'more-arrow'} style={styles.InstagramViewActionArrowImg} size={12} color={colors.palette.white} />
        </CustomView>
      </CustomTouchableOpacity>
    </CustomView>
  )
}
