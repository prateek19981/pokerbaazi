import React, { FunctionComponent, memo, useEffect, useRef } from 'react'
import { Animated, View } from 'react-native'
import { useTheme } from '@theme'
import { HOME_BANNERS_MARGIN_H, makeStyles } from './home-screen-section.styles'
import { FTDBonusTileView } from '../../ftd-bonus-tile-view'
import { HomeScreenSectionBody } from '../home-screen-section-body/home-screen-section-body'
import { HomeScreenSectionHeader } from '../home-screen-section-header/home-screen-section-header'
import { HowToPlayTile } from '../../how-to-play-tile-view'
import { LeaderboardDailyWinnings } from '../../leaderboard-daily-winnings'
import { UpdateUsernameTileView } from '../../update-username-tile-view'
import { Device } from '@utils'
import { PersonalisedTargetsHomeScreenTile } from '../../../components/personalised-targets-home-screen-tile'
import { HomeFAQ } from '../home-faq/home-faq'

export interface HomeScreenSectionProps {
  section: any
  sectionIndex: number
  homeConfig: any
  recentlyPlayedCashGames: any
  navigateTo: FunctionType
  isM0M3User: boolean
  isUsernameChangeAllowed: boolean
  userNickname: string
  homeBanners: any
  isHomeScreenLoaded: boolean
  showFtdTile: boolean
  appLanguage: any
  activeTargets: Array<any>
}

const HomeScreenSectionComponent: FunctionComponent<HomeScreenSectionProps> = (props) => {
  const {
    section,
    sectionIndex,
    homeConfig,
    recentlyPlayedCashGames,
    navigateTo,
    isM0M3User,
    isUsernameChangeAllowed,
    userNickname,
    homeBanners,
    isHomeScreenLoaded = false,
    showFtdTile = false,
    appLanguage,
    activeTargets = []
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const homeConfigTheme = isDark ? homeConfig?.theme?.darkTheme : homeConfig?.theme?.lightTheme
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  const animatedHeight = useRef(new Animated.Value(0)).current
  const height = 104

  const ftdAnimatedStyle = useRef({
    height: Animated.multiply(animatedHeight, height),
    marginBottom: Animated.multiply(animatedHeight, 24),
    marginTop: Animated.multiply(animatedHeight, 6),
    opacity: animatedHeight,
  }).current

  useEffect(() => {
    if (isHomeScreenLoaded) {
      Animated.timing(animatedHeight, {
        delay: 1000,
        duration: 500,
        toValue: showFtdTile ? 1 : 0,
        useNativeDriver: false,
      }).start()
    }
  }, [isHomeScreenLoaded, showFtdTile])

  if (section.key) {
    switch (section.key) {
      case 'FAQ':
        return (
          <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
            <HomeScreenSectionHeader
              section={section}
              customMainTitleStyle={homeConfigTheme.mainTitleStyle}
              customSubTitleStyle={homeConfigTheme.subTitleStyle}
              customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
              customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
              customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
              navigateTo={navigateTo}
            />
            <HomeFAQ />
          </View>
        )
      case 'RECENTLY_PLAYED':
        if (recentlyPlayedCashGames?.length) {
          return (
            <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
              <HomeScreenSectionHeader
                section={section}
                customMainTitleStyle={homeConfigTheme.mainTitleStyle}
                customSubTitleStyle={homeConfigTheme.subTitleStyle}
                customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
                customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
                customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
                navigateTo={navigateTo}
              />
              <HomeScreenSectionBody
                section={section}
                screenMargin={screenMargin}
                customButtonTextStyle={homeConfigTheme.buttonTextStyle}
                navigateTo={navigateTo}
                appLanguage={appLanguage}
                homeBanners={homeBanners}
              />
            </View>
          )
        }
        break

      case 'SIT_AND_GO':
        return (
          <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
            <HomeScreenSectionHeader
              section={section}
              customMainTitleStyle={homeConfigTheme.mainTitleStyle}
              customSubTitleStyle={homeConfigTheme.subTitleStyle}
              customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
              customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
              customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
              navigateTo={navigateTo}
            />
            <HomeScreenSectionBody
              section={section}
              screenMargin={screenMargin}
              customButtonTextStyle={homeConfigTheme.buttonTextStyle}
              navigateTo={navigateTo}
              appLanguage={appLanguage}
              homeBanners={homeBanners}
            />
          </View>
        )

      case 'COPYRIGHT':
        return (
          <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
            <HomeScreenSectionHeader
              section={section}
              customMainTitleStyle={homeConfigTheme.mainTitleStyle}
              customSubTitleStyle={homeConfigTheme.subTitleStyle}
              customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
              customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
              customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
              navigateTo={navigateTo}
            />
          </View>
        )

      case 'DAILY_WINNING':
        return (
          <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
            <LeaderboardDailyWinnings type={'home'} />
          </View>
        )

      case 'HOW_TO_PLAY_POKER_TILE':
        if (!Device.isFull || isM0M3User) {
          return (
            <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
              <HowToPlayTile />
            </View>
          )
        }
        return null

      case 'HOW_TO_PLAY':
        if (
          (!Device.isFull || isM0M3User) &&
          section.itemsKey &&
          homeBanners[section.itemsKey]?.length
        ) {
          return (
            <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
              <HomeScreenSectionHeader
                section={section}
                customMainTitleStyle={homeConfigTheme.mainTitleStyle}
                customSubTitleStyle={homeConfigTheme.subTitleStyle}
                customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
                customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
                customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
                navigateTo={navigateTo}
              />
              <HomeScreenSectionBody
                section={section}
                screenMargin={screenMargin}
                customButtonTextStyle={homeConfigTheme.buttonTextStyle}
                navigateTo={navigateTo}
                appLanguage={appLanguage}
                homeBanners={homeBanners}
              />
            </View>
          )
        }
        return null

      case 'FTD_HOME_TILE':
        return (
          <Animated.View key={`section-${section.key}-${sectionIndex}`} style={[styles.SectionContainer, ftdAnimatedStyle]}>
            <FTDBonusTileView />
          </Animated.View>
        )

      case 'PERSONALISED_TARGET_HOME_TILE':
        if (activeTargets.length) {
          return (
            <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
              <PersonalisedTargetsHomeScreenTile />
            </View>
          )
        }
        return null

      case 'UPDATE_USERNAME_HOME_TILE':
        if (isUsernameChangeAllowed && userNickname) {
          return (
            <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
              <UpdateUsernameTileView />
            </View>
          )
        }
        return null

      default:
        if (section.itemsKey && homeBanners[section.itemsKey]?.length) {
          return (
            <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
              <HomeScreenSectionHeader
                section={section}
                customMainTitleStyle={homeConfigTheme.mainTitleStyle}
                customSubTitleStyle={homeConfigTheme.subTitleStyle}
                customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
                customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
                customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
                navigateTo={navigateTo}
              />
              <HomeScreenSectionBody
                section={section}
                screenMargin={screenMargin}
                customButtonTextStyle={homeConfigTheme.buttonTextStyle}
                navigateTo={navigateTo}
                appLanguage={appLanguage}
                homeBanners={homeBanners}
              />
            </View>
          )
        }
    }
  }
  return null
}

export const HomeScreenSection = memo(HomeScreenSectionComponent)
