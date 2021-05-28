import React, { FunctionComponent as Component, memo, useState } from 'react'
import { Text, View } from 'react-native'
import { styles } from './tourney-list-item.styles'
import { TourneyListItemProps } from './tourney-list-item.props'
import Presets from './tourney-list-item.presets'
import { CardView } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, getDate, getTime, images, CustomSvg } from '@utils'
import { CustomImage } from '../custom-image/custom-image'

const torunamentCardIconUris = {
  1: images['image_tournament_icon'],
  2: images['image_sattelite_icon'],
  3: images['image_bounty_icon'],
  4: images['image_multiday_icon'],
  5: images['image_timer_icon'],
}

const TourneyListItemComponent: Component<TourneyListItemProps> = (
  props,
) => {
  const {
    featured = true,
    gameCardIcon = 1,
    gameCardTitle = 'The Summit: 15 Lac GTD',
    totalValue = 15,
    totalPlayersCount = 564,
    minBuyInValue = 5.5,
    currentDate,
    preset = 0,
    onViewTapped,
    onPress,
    showTicket = true,
    showNps = false,
  } = props

  const date = getDate(currentDate)
  const time = getTime(currentDate)

  return (
    <CardView style={styles.ShadowWrapper} isTouchable={true} onPress={onPress} shadowRatio={0}>
      <View style={styles.UserInfoContainer}>
        <CustomImage source={torunamentCardIconUris[gameCardIcon]} style={styles.RibbonIcon}/>
        <View style={[styles.ContentContainer, styles.Flex]}>
          <View style={styles.MainContent}>
            <View style={styles.TournamentName}>
              {showNps && <CustomImage source={images['image_nps_mini_logo']} style={styles.NPSIcon}/>}
              <Text numberOfLines={1} style={styles.ContentHeader}>{gameCardTitle}</Text>
            </View>
            <View style={styles.ContentContainer}>
              <View>
                <CustomImage source={images['image_small_cup_icon']} style={styles.ContentIcon}/>
                <Text style={styles.ContentValue}>{convertNumberToCommasKLC(totalValue, true, false, true)}</Text>
              </View>
              <View>
                <CustomImage
                  style={styles.ContentIcon}
                  source={images['image_cash_games_players_icon']}
                />
                <Text style={styles.ContentValue}>{totalPlayersCount}</Text>
              </View>
            </View>

            <View style={styles.BuyInContainer}>
              <Text style={[styles.ContentText, styles.ContentLineHeight, styles.BuyIn]}>Buy-in:</Text>
              <View style={styles.BuyInWrapper}>
                <CustomImage
                  style={[styles.ContentIcon, styles.ContentIconPosition]}
                  source={images['image_cash_games_buyIn_icon']}
                />
                <Text style={[styles.ContentValue, styles.BuyInValue, styles.ContentLineHeight]}>
                  {convertNumberToCommasKLC(minBuyInValue, true, false, true)}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.ContentPosition}>
            <Text style={[styles.ContentText, styles.CurrentDate]}>{date}</Text>
            <View style={styles.IconPosition}>
              <CustomSvg.Svg style={styles.CurrentTimeGradient} height="20" width="45">
                <CustomSvg.Defs>
                  <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                    <CustomSvg.Stop offset="0" stopColor={colors.palette.grey8B} stopOpacity="0.3"/>
                    <CustomSvg.Stop offset="1" stopColor={colors.palette.greyE5} stopOpacity="0.7"/>
                  </CustomSvg.LinearGradient>
                  <Text style={styles.CurrentTime}>{time}</Text>
                </CustomSvg.Defs>
                <CustomSvg.Rect rx={4} ry={4} height="20" width="45" stroke="none" fill="url(#grad)"/>
              </CustomSvg.Svg>
            </View>
          </View>
        </View>
        <View
          style={[
            styles.RegistrationTextContainer,
            { backgroundColor: Presets[preset]?.backgroundColor || Presets[0].backgroundColor },
          ]}
        >
          <Text style={styles.RegistrationText}>{Presets[preset]?.registrationAvailability || Presets[0].registrationAvailability}</Text>
          <View style={styles.ArrowWrapper}>
            <View
              style={styles.Arrow}
              hitSlop={styles.ArrowPosition}
              onStartShouldSetResponder={onViewTapped}
            />
          </View>
        </View>
      </View>
      {featured && <View style={styles.GameTypeBadge}>
        <View style={styles.RibbonLower} />
        <CustomImage source={images['image_ribbon_upper']} style={styles.RibbonUpper}/>
        <Text style={[styles.Ribbon, styles.FeaturedText]}>FEATURED</Text>
      </View>
      }
    </CardView>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
