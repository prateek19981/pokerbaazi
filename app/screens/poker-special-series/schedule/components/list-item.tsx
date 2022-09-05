import React, { memo } from 'react'
import { View } from 'react-native'

import { CardView, CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC, getDate, getTime, images, CustomSvg } from '@utils'
import { colors } from '@theme'

import RibbonUpper from '../assets/ribbon-upper.svg'
import RibbonLower from '../assets/ribbon-lower.svg'

import { styles } from './list-item.styles'

const ScheduleListItemComponent = props => {
  const {
    featured = true,
    gameCardTitle = 'The Summit: 15 Lac GTD',
    buyInValue = 5.5,
    currentDate,
    specialText = '',
    icon,
  } = props

  const date = getDate(currentDate, true)
  const time = getTime(currentDate, true)

  return (
    <View style={styles.Container}>
      <CardView style={styles.ShadowWrapper}>
        <View style={[styles.UserInfoContainer, featured && styles.FeaturedContainer]}>
          <View style={styles.ContentPadding}>
            <CustomImage source={{ uri: icon }} style={styles.RibbonIcon} />
          </View>
          <View style={featured ? styles.MainContent : styles.MainContentFeatured}>
            <View>
              <CustomText numberOfLines={2} style={[styles.ContentHeader, featured && styles.FeaturedCardHeaderText]}>
                {gameCardTitle}
              </CustomText>
            </View>
            {specialText.length > 0 && (
              <CustomText style={[styles.SpecialText, featured && styles.FeaturedCardText]}>{specialText}</CustomText>
            )}

            <View style={styles.BuyInContainer}>
              <View style={styles.BuyIn}>
                <CustomText style={[styles.ContentText, styles.ContentLineHeight, featured && styles.FeaturedCardText]}>
                  Buy-in:
                </CustomText>
              </View>
              <View style={styles.BuyInWrapper}>
                <CustomImage style={[styles.ContentIcon, styles.ContentIconPosition]} source={images['image_cash_games_buyIn_icon']} />
                <CustomText style={[styles.ContentValue, styles.BuyInValue, styles.ContentLineHeight, featured && styles.FeaturedCardText]}>
                  {convertNumberToCommasKLC(buyInValue, true, false, true)}
                </CustomText>
              </View>
            </View>
          </View>
          <View style={[styles.TimeContent, styles.ContentPosition]}>
            <CustomText style={[styles.ContentText, styles.CurrentDate, featured && styles.FeaturedCardText]}>{date}</CustomText>
            <View style={[styles.ContentContainer, featured && styles.FeaturedTimeContainer]}>
              <CustomSvg.Svg style={styles.CurrentTimeGradient} height="20" width="45">
                <CustomSvg.Defs>
                  <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                    <CustomSvg.Stop offset="0" stopColor={colors.palette.grey8B} stopOpacity="0.3" />
                    <CustomSvg.Stop offset="1" stopColor={colors.palette.greyE5} stopOpacity="0.7" />
                  </CustomSvg.LinearGradient>
                  <CustomText style={[styles.CurrentTime, featured && styles.FeaturedCardTimeText]}>{time}</CustomText>
                </CustomSvg.Defs>
                <CustomSvg.Rect rx={4} ry={4} height="20" width="45" stroke="none" fill="url(#grad)" />
              </CustomSvg.Svg>
            </View>
          </View>
        </View>
        {featured && (
          <View style={styles.GameTypeBadge}>
            <View style={styles.RibbonLowerPaddings}>
              <RibbonLower height={22} width={7} />
            </View>
            <RibbonUpper height={34} width={84} style={styles.RibbonShadow}/>
            <CustomText style={[styles.Ribbon, styles.FeaturedText]}>FEATURED</CustomText>
          </View>
        )}
      </CardView>
    </View>
  )
}

export const ScheduleListItem = memo(ScheduleListItemComponent)
