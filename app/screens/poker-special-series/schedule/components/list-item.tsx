import React, { FunctionComponent as Component, memo } from 'react'
import { Text, View } from 'react-native'
import { styles } from './list-item.styles'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'

import { CardView, CustomImage } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, getDate, getTime, images } from '@utils'

import RibbonUpper from '../assets/ribbon-upper.svg'
import RibbonLower from '../assets/ribbon-lower.svg'

const cashGamesBuyInIcon = images['image_cash_games_buyIn_icon']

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
          <View style={[styles.MainContent, featured && { height: 58 }]}>
            <View>
              <Text numberOfLines={2} style={[styles.ContentHeader, featured && styles.FeaturedCardHeaderText]}>
                {gameCardTitle}
              </Text>
            </View>
            {specialText.length > 0 && (
              <Text style={[styles.SpecialText, featured && styles.FeaturedCardText]}>{specialText}</Text>
            )}

            <View style={styles.BuyInContainer}>
              <View style={styles.BuyIn}>
                <Text style={[styles.ContentText, styles.ContentLineHeight, featured && styles.FeaturedCardText]}>
                  Buy-in:
                </Text>
              </View>
              <View style={styles.BuyInWrapper}>
                <CustomImage style={[styles.ContentIcon, styles.ContentIconPosition]} source={cashGamesBuyInIcon} />
                <Text
                  style={[
                    styles.ContentValue,
                    styles.BuyInValue,
                    styles.ContentLineHeight,
                    featured && styles.FeaturedCardText,
                  ]}
                >
                  {convertNumberToCommasKLC(buyInValue, true, false, true)}
                </Text>
              </View>
            </View>
          </View>
          <View style={[styles.TimeContent, styles.ContentPosition]}>
            <Text style={[styles.ContentText, styles.CurrentDate, featured && styles.FeaturedCardText]}>{date}</Text>
            <View style={[styles.ContentContainer, featured && styles.FeaturedTimeContainer]}>
              <Svg style={styles.CurrentTimeGradient} height="20" width="45">
                <Defs>
                  <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor={colors.palette.grey8B} stopOpacity="0.3" />
                    <Stop offset="1" stopColor={colors.palette.greyE5} stopOpacity="0.7" />
                  </LinearGradient>
                  <Text style={[styles.CurrentTime, featured && styles.FeaturedCardTimeText]}>{time}</Text>
                </Defs>
                <Rect rx={4} ry={4} height="20" width="45" stroke="none" fill="url(#grad)" />
              </Svg>
            </View>
          </View>
        </View>
        {featured && (
          <View style={styles.GameTypeBadge}>
            <View style={styles.RibbonLowerPaddings}>
              <RibbonLower height={22} width={7} />
            </View>
            <RibbonUpper height={34} width={84} style={styles.RibbonShadow}/>
            <Text style={[styles.Ribbon, styles.FeaturedText]}>FEATURED</Text>
          </View>
        )}
      </CardView>
    </View>
  )
}

export const ScheduleListItem = memo(ScheduleListItemComponent)
