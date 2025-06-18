import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { deeplinkNavigate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React from 'react'
import { makeStyles } from './for-more-update.styles'
import { useStores } from '@models'

interface CtaItem {
  title: string
  sectionRedirection: {
    redirectionType: 'WEBLINK' | 'DEEPLINK' | string
    redirectionParams: {
      redirectionUrl: string
      browserRedirection: 'external' | 'internal' | string
    }
  }
}

interface ForMoreUpdateProps {
  sectionTitle: string
  forMoreData: CtaItem[]
}

export const ForMoreUpdate: React.FC<ForMoreUpdateProps> = ({ forMoreData, sectionTitle }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const onPress = (cta: string, redirection): void => {
    trackEventCleverTap(TRACK_EVENTS.TCOC_HOMESCREEN_ITEM_CLICKED, store.AuthStore, {
      banner_name: sectionTitle,
      cta
    })
    redirection && deeplinkNavigate(redirection)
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

      <CustomTouchableOpacity
        onPress={() => onPress('Instagram', forMoreData[0].sectionRedirection)}
        style={styles.InstagramViewAction}>
        <CustomImage style={styles.InstagramIcon} source={getImage('image_tcoc_more_section_instagram')} />
        <CustomText style={styles.InstagramTitle}>{forMoreData[0].title}</CustomText>
        <CustomView style={styles.InstagramViewActionArrow}>
          <Icon name={'more-arrow'} style={styles.InstagramViewActionArrowImg} size={12} color={colors.palette.white} />
        </CustomView>
      </CustomTouchableOpacity>

      <CustomView style={styles.sepratorContainer} >
        <CustomView style={styles.seprator} />
      </CustomView>

      <CustomTouchableOpacity
        onPress={() => onPress('YouTube', forMoreData[1].sectionRedirection)}
        style={styles.YoutubeViewAction}>
        <CustomImage style={styles.InstagramIcon} source={getImage('image_tcoc_more_section_youtube')} />
        <CustomText style={styles.InstagramTitle}>{forMoreData[1].title}</CustomText>
        <CustomView style={styles.InstagramViewActionArrow}>
          <Icon name={'more-arrow'} style={styles.InstagramViewActionArrowImg} size={12} color={colors.palette.white} />
        </CustomView>
      </CustomTouchableOpacity>
    </CustomView>
  )
}
