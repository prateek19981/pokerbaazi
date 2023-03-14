import React, { FunctionComponent, memo, useRef } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'
import { HOME_BANNERS_MARGIN_H, makeStyles } from './home-screen-section.styles'
import { HomeScreenSectionBody } from '../home-screen-section-body/home-screen-section-body'
import { HomeScreenSectionHeader } from '../home-screen-section-header/home-screen-section-header'
import { HowToPlayTile } from '../../how-to-play-tile-view'
import { LeaderboardDailyWinnings } from '../../leaderboard-daily-winnings'
import { UpdateUsernameTileView } from '../../update-username-tile-view'
import { Device, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { PersonalisedTargetsHomeScreenTile } from '../../../components/personalised-targets-home-screen-tile'
import { HomeFAQ } from '../home-faq/home-faq'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { LeaderboardWinnings } from '@components'
import HomeScreenNpsVideoSlider from '../home-screen-nps-video-slider/home-screen-nps-video-slider'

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
  showFtdTile: boolean
  ftdFeaturedCode?: string
  showKycTile: boolean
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
    showFtdTile = false,
    ftdFeaturedCode = '',
    showKycTile = false,
    appLanguage,
    activeTargets = [],
  } = props

  const { colors, isDark } = useTheme()
  const store = useStores()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const homeConfigTheme = isDark ? homeConfig?.theme?.darkTheme : homeConfig?.theme?.lightTheme
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  const onFtdPress = useRef(() => {
    navigation.navigate('CashierAddCash', { couponApplied: ftdFeaturedCode, couponMinDeposit: 0 })
  }).current

  const onKycPress = useRef(() => {
    navigation.navigate('DrawerKycWrapper')
  }).current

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
              <HowToPlayTile source={'HOME_HOW_TO_PLAY_POKER_TILE'} />
            </View>
          )
        }
        return null

      case 'HOW_TO_PLAY':
        if ((!Device.isFull || isM0M3User) && section.itemsKey && homeBanners[section.itemsKey]?.length) {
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

      case 'FTD':
        if (showFtdTile && section.itemsKey && homeBanners[section.itemsKey]?.length) {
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
                navigateTo={() => {
                  trackEventCleverTap(TRACK_EVENTS.DEPOSIT_CODE_BANNER_CLICKED, store.AuthStore, {
                    banner_name: section.key,
                  })
                  onFtdPress()
                }}
                appLanguage={appLanguage}
                homeBanners={homeBanners}
              />
            </View>
          )
        }
        return null

      case 'KYC':
        if (showKycTile && section.itemsKey && homeBanners[section.itemsKey]?.length) {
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
                navigateTo={() => {
                  trackEventCleverTap(TRACK_EVENTS.UPDATE_YOUR_KYC_BANNER_CLICKED, store.AuthStore, {
                    banner_name: section.key,
                  })
                  onKycPress()
                }}
                appLanguage={appLanguage}
                homeBanners={homeBanners}
              />
            </View>
          )
        }
        return null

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

      case 'NPS_VIDEO_SLIDER' :
        return <HomeScreenNpsVideoSlider />
      case 'CURRENT_LB_WINNING' :
        return <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
        <LeaderboardWinnings type={'home'} />
      </View>
      default:
        if (section.itemsKey && homeBanners[section.itemsKey]?.length) {
          return (
            <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
              <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
                <LeaderboardWinnings type={'home'} />
              </View>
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
