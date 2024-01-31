import React, { memo, useMemo } from 'react'
import { View } from 'react-native'

import {
  LeaderboardWinnings,
  MissionsHomeProgressCard,
  PersonalisedTargetsHomeScreenTile,
  RecentlyPlayedGames,
  SngListCompact,
  UpdateUsernameBanner,
} from '@components'
import { HOME_SECTIONS } from '@constants'

import { HomeScreenSectionBody } from '../home-screen-section-body'
import { HomeScreenSectionHeader } from '../home-screen-section-header'

import { HOME_BANNERS_MARGIN_H, styles } from './home-screen-section.styles'
import { HomeScreenLeaderboard } from '../home-screen-leaderboard'
import { HomeScreenKyc } from '../home-screen-kyc'
import { HomeScreenFtd } from '../home-screen-ftd'

export interface HomeScreenSectionProps {
  section: any
  sectionIndex: number
  homeConfig: any
  recentlyPlayedCashGames: any
  navigateTo: FunctionType
  homeBanners: any
  appLanguage: any
  appSessionCount?: number
}

const HomeScreenSectionComponent = (props:HomeScreenSectionProps) => {
  const { section, sectionIndex, homeConfig, navigateTo, homeBanners, appLanguage, appSessionCount = 100 } = props

  const homeConfigTheme = homeConfig?.theme?.lightTheme
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  const itemKey = useMemo(() => `section-${section.key}-${sectionIndex}`, [])

  const HeaderComponent = useMemo(() => {
    return (
      <HomeScreenSectionHeader
        section={section}
        customMainTitleStyle={homeConfigTheme.mainTitleStyle}
        customSubTitleStyle={homeConfigTheme.subTitleStyle}
        customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
        customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
        customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
        navigateTo={navigateTo}
      />
    )
  }, [section])

  if (section.key) {
    switch (section.key) {

      case HOME_SECTIONS.COPYRIGHT:
        return (
          <View key={itemKey} style={styles.SectionContainer}>
            {HeaderComponent}
          </View>
        )

      case HOME_SECTIONS.FTD:
        return (
          <HomeScreenFtd
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={styles.SectionContainer}
            section={section}
            screenMargin={screenMargin}
            customButtonTextStyle={homeConfigTheme.buttonTextStyle}
            appLanguage={appLanguage}
            homeBanners={homeBanners}
          />
        )
      case HOME_SECTIONS.LEADERBOARDS:
        return <HomeScreenLeaderboard key={itemKey} HeaderComponent={HeaderComponent} containerStyle={[styles.SectionContainer, styles.SectionContainerLeaderboard]} />

      case HOME_SECTIONS.LEADERBOARD_WINNINGS :
        if (appSessionCount > 2) {
          return (
            <View key={`section-${section.key}-${sectionIndex}`} style={styles.SectionContainer}>
              <LeaderboardWinnings type={'home'} />
            </View>
          )
        }
        return null

      case HOME_SECTIONS.MISSIONS:
        return <MissionsHomeProgressCard key={itemKey} HeaderComponent={HeaderComponent} containerStyle={styles.SectionContainer} />

      case HOME_SECTIONS.PERSONALISED_TARGET:
        return <PersonalisedTargetsHomeScreenTile key={itemKey} HeaderComponent={HeaderComponent} containerStyle={styles.SectionContainer} />

      case HOME_SECTIONS.RECENTLY_PLAYED:
        return <RecentlyPlayedGames key={itemKey} HeaderComponent={HeaderComponent} containerStyle={[styles.SectionContainer, styles.SectionContainerRecentlyPlayed]} />

      case HOME_SECTIONS.KYC:
        return (
          <HomeScreenKyc
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={styles.SectionContainer}
            section={section}
            screenMargin={screenMargin}
            customButtonTextStyle={homeConfigTheme.buttonTextStyle}
            appLanguage={appLanguage}
            homeBanners={homeBanners}
          />
        )

      case HOME_SECTIONS.SIT_AND_GO:
        return (
          <SngListCompact
            showCustomScrollbar={section?.showCustomScrollbar}
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={styles.SectionContainer}
          />
        )

      case HOME_SECTIONS.UPDATE_USERNAME:
        return <UpdateUsernameBanner key={itemKey} containerStyle={[styles.SectionContainer, section.sectionStyle]} />

      default:
        if ((homeBanners[section.itemsKey]?.length) || section.force) {
          return (
            <View key={itemKey} style={[styles.SectionContainer, section.sectionStyle]}>
              {HeaderComponent}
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
