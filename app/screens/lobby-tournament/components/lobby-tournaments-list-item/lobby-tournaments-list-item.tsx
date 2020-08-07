import * as React from 'react'
import { Image, Text, View } from 'react-native'

import { useObserver } from 'mobx-react-lite'

import { lobbyTournamentsListItemStyles as styles } from './lobby-tournaments-list-item.styles'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import SmallCupIcon from './assets/small-cup-icon.svg'
import TicketIcon from './assets/ticket-icon.svg'
import RibbonUpper from './assets/ribbon-upper.svg'
import RibbonLower from './assets/ribbon-lower.svg'

import { LobbyTournamentsListItemProps } from './lobby-tournaments-list-item.props'
import { CardView } from '../../../../components'

import Presets from './lobby-tournaments-list-item.presets'

import TournamentCardIcon from './assets'
import { colors } from '../../../../theme'

export const LobbyTournamentsListItem: React.FunctionComponent<LobbyTournamentsListItemProps> = (
  props,
) => {
  const {
    featured = true,
    gameCardIcon = 1,
    gameCardTitle = 'The Summit: 15 Lac GTD',
    totalValue = '15',
    totalPlayersCount = 564,
    minBuyInValue = 5.5,
    currentDate = 1596652200000,
    preset = 'Announced',
    onViewTapped,
    showTicket = true,
  } = props

  const TournamentCardUri = TournamentCardIcon.get(gameCardIcon)

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const getDate = (timestamp) => {
    return `${new Date(timestamp).getDate()} ${monthNames[new Date(timestamp).getMonth()]}`
  }

  const getTime = (timestamp) => {
    return `${new Date(currentDate).getHours()}:${new Date(currentDate).getMinutes()}`
  }

  return useObserver(() => (
    <View
      style={styles.Wrapper}
    >
      {featured && <View
        style={styles.GameTypeBadge}
      >
        <View style={styles.RibbonLowerPaddings}>
          <RibbonLower height={22} width={7}/>
        </View>
        <RibbonUpper height={34} width={84}/>
        <Text style={[styles.Ribbon, styles.FeaturedText]}>FEATURED</Text>
      </View>
      }

      <View style={styles.ShadowWrapper}>
        <CardView onPress={() => console.log('navigate')}>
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
                    <Text style={styles.ContentValue}>{totalValue}L</Text>
                  </View>
                  <View>
                    <Image
                      style={styles.ContentIcon}
                      source={require('./assets/cash-games-players-icon.png')}
                    />
                    <Text style={styles.ContentValue}>{totalPlayersCount}</Text>
                  </View>
                </View>

                <View style={[styles.BuyInContainer]}>
                  <View style={styles.BuyIn}>
                    <Text style={[styles.ContentText, styles.ContentLineHeight]}>Buy-in:</Text>
                  </View>
                  <View style={styles.BuyInWrapper}>
                    <Image
                      style={[styles.ContentIcon, styles.ContentIconPosition]}
                      source={require('./assets/cash-games-buyIn-icon.png')}
                    />
                    <Text style={[styles.ContentValue, styles.BuyInValue, styles.ContentLineHeight]}>
                      {minBuyInValue}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={[styles.Content, styles.ContentPosition]}>
                <Text style={[styles.ContentText, styles.CurrentDate]}>{getDate(currentDate)}</Text>
                <View style={[styles.ContentContainer, styles.IconPosition]}>
                  {showTicket &&
                    <View style={[styles.ContentIcon, styles.TicketIconPaddings]}>
                      <TicketIcon />
                    </View>
                  }
                  <Svg style={styles.CurrentTimeGradient} height="20" width="45">
                    <Defs>
                      <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                        <Stop offset="0" stopColor={colors.palette.grey8B} stopOpacity="0.3"/>
                        <Stop offset="1" stopColor={colors.palette.greyE5} stopOpacity="0.7"/>
                      </LinearGradient>
                      <Text style={styles.CurrentTime}>{getTime(currentDate)}</Text>
                    </Defs>
                    <Rect rx={4} ry={4} height="20" width="45" stroke="none" fill="url(#grad)"/>
                  </Svg>
                </View>
              </View>
            </View>
            <View
              style={[
                styles.RegistrationTextContainer,
                { backgroundColor: Presets[preset].backgroundColor },
              ]}
            >
              <Text style={styles.RegistrationText}>{Presets[preset].registrationAvailability}</Text>
              <View style={styles.ArrowWrapper}>
                <View
                  style={styles.Arrow}
                  hitSlop={styles.ArrowPosition}
                  onStartShouldSetResponder={onViewTapped}
                />
              </View>
            </View>
          </View>
        </CardView>
      </View>
    </View>
  ))
}
