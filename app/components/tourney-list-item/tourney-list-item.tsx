import React, { FunctionComponent as Component, memo } from 'react'
import { Text, View } from 'react-native'
import { styles } from './tourney-list-item.styles'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { TourneyListItemProps } from './tourney-list-item.props'
import Presets from './tourney-list-item.presets'
import TournamentCardIcon from './assets'
import { CardView } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, getDate, getTime, images } from '@utils'

import SmallCupIcon from './assets/small-cup-icon.svg'
import RibbonUpper from './assets/ribbon-upper.svg'
import RibbonLower from './assets/ribbon-lower.svg'
import { CustomImage } from '../custom-image/custom-image'

const cashGamesPlayersIcon = images['image_cash_games_players_icon']
const cashGamesBuyInIcon = images['image_cash_games_buyIn_icon']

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
  } = props

  const TournamentCardUri = TournamentCardIcon.get(gameCardIcon)
  const date = getDate(currentDate)
  const time = getTime(currentDate)

  return (
    <View style={styles.Container}>
      <CardView style={styles.ShadowWrapper} isTouchable={true} onPress={onPress}>
        <View style={styles.UserInfoContainer}>
          <View style={[styles.Content, styles.ContentPadding]}>
            <TournamentCardUri style={styles.RibbonIcon}/>
          </View>
          <View style={[styles.ContentContainer, styles.Flex]}>
            <View style={styles.MainContent}>
              <View>
                <Text numberOfLines={1} style={styles.ContentHeader}>{gameCardTitle}</Text>
              </View>
              <View style={styles.ContentContainer}>
                <View>
                  <SmallCupIcon style={styles.ContentIcon}/>
                  <Text style={styles.ContentValue}>{convertNumberToCommasKLC(totalValue, true, false, true)}</Text>
                </View>
                <View>
                  <CustomImage
                    style={styles.ContentIcon}
                    source={cashGamesPlayersIcon}
                  />
                  <Text style={styles.ContentValue}>{totalPlayersCount}</Text>
                </View>
              </View>

              <View style={styles.BuyInContainer}>
                <View style={styles.BuyIn}>
                  <Text style={[styles.ContentText, styles.ContentLineHeight]}>Buy-in:</Text>
                </View>
                <View style={styles.BuyInWrapper}>
                  <CustomImage
                    style={[styles.ContentIcon, styles.ContentIconPosition]}
                    source={cashGamesBuyInIcon}
                  />
                  <Text style={[styles.ContentValue, styles.BuyInValue, styles.ContentLineHeight]}>
                    {convertNumberToCommasKLC(minBuyInValue, true, false, true)}
                  </Text>
                </View>
              </View>
            </View>
            <View style={[styles.Content, styles.ContentPosition]}>
              <Text style={[styles.ContentText, styles.CurrentDate]}>{date}</Text>
              <View style={[styles.ContentContainer, styles.IconPosition]}>
                <Svg style={styles.CurrentTimeGradient} height="20" width="45">
                  <Defs>
                    <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                      <Stop offset="0" stopColor={colors.palette.grey8B} stopOpacity="0.3"/>
                      <Stop offset="1" stopColor={colors.palette.greyE5} stopOpacity="0.7"/>
                    </LinearGradient>
                    <Text style={styles.CurrentTime}>{time}</Text>
                  </Defs>
                  <Rect rx={4} ry={4} height="20" width="45" stroke="none" fill="url(#grad)"/>
                </Svg>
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
          <View style={styles.RibbonLowerPaddings}>
            <RibbonLower height={22} width={7}/>
          </View>
          <RibbonUpper height={34} width={84}/>
          <Text style={[styles.Ribbon, styles.FeaturedText]}>FEATURED</Text>
        </View>
        }
      </CardView>
    </View>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
