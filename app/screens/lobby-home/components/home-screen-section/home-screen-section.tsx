import React, { FC, memo, useMemo } from 'react'
import { View } from 'react-native'
import { CustomPlotlineWidget, MissionsHomeProgressCard, PersonalisedTargetsHomeScreenTileV2, PSLWidget, RecentlyPlayedGames, SngListCompact, UpdateUsernameBanner } from '@components'
import { HOME_SECTIONS } from '@constants'
import { HomeScreenSectionBody } from '../home-screen-section-body'
import { HomeScreenSectionHeader } from '../home-screen-section-header'
import { HOME_BANNERS_MARGIN_H, styles } from './home-screen-section.styles'
import { HomeScreenLeaderboard } from '../home-screen-leaderboard'
import { HomeScreenKyc } from '../home-screen-kyc'
import { HomeScreenFtd } from '../home-screen-ftd'
import { SharedValue } from 'react-native-reanimated'
import { HomeScreenOfcRewards } from '../home-screen-ofc-rewards'
import { AicHomeStrip, AicHomeTile } from '../home-screen-aic'
import { TNChangesTile } from '../home-screen-tn-changes'
import { MyTicketsWidget } from '../home-my-ticket'

export interface HomeScreenSectionProps {
  section: HomeSectionType
  sectionIndex: number
  homeConfig: any
  recentlyPlayedCashGames: any
  navigateTo: FunctionType
  homeBanners: any
  appLanguage: any
  scrollY: SharedValue<number>
}

const HomeScreenSectionComponent: FC<HomeScreenSectionProps> = (props) => {
  const { section, sectionIndex, homeConfig, navigateTo, homeBanners, appLanguage, scrollY } = props

  const homeConfigTheme = homeConfig?.theme?.lightTheme || {}
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  const itemKey = useMemo(() => `section-${section.key}-${sectionIndex}`, [])

  const HeaderComponent = useMemo(() => (
    <HomeScreenSectionHeader
      section={section}
      customMainTitleStyle={homeConfigTheme.mainTitleStyle}
      customSubTitleStyle={homeConfigTheme.subTitleStyle}
      customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
      customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
      customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
      navigateTo={navigateTo}
    />
  ), [section])

  const PlotlineWidgetTop = useMemo(() => {
    if (section.showPlotlineWidgetOnTop) {
      return (
        <>
          <CustomPlotlineWidget testID={`${section.key}_top_1`} />
          <CustomPlotlineWidget testID={`${section.key}_top_2`} />
        </>
      )
    }
    return null
  }, [section])

  const PlotlineWidgetBottom = useMemo(() => {
    if (section.showPlotlineWidgetOnBottom) {
      return (
        <>
          <CustomPlotlineWidget testID={`${section.key}_bottom_1`} />
          <CustomPlotlineWidget testID={`${section.key}_bottom_2`} />
        </>
      )
    }
    return null
  }, [section])

  if (section.key) {
    switch (section.key) {
      case HOME_SECTIONS.AIC_STRIP:
        return (<AicHomeStrip/>)

      case HOME_SECTIONS.AIC_TILE:
        return (<AicHomeTile/>)

      case HOME_SECTIONS.TN_CHANGES_TILE:
        return (<TNChangesTile section={section} customMainTitleStyle={section.mainTitleStyle} />)

      case HOME_SECTIONS.COPYRIGHT:
      case HOME_SECTIONS.TEXT_ONLY:
        return (
          <>
            {PlotlineWidgetTop}
            <View key={itemKey} style={styles.SectionContainer}>
              {HeaderComponent}
            </View>
            {PlotlineWidgetBottom}
          </>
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
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
          />
        )

      case HOME_SECTIONS.LEADERBOARDS:
        return (
          <HomeScreenLeaderboard
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={[styles.SectionContainer, section.sectionStyle]}
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
            homeConfigTheme={homeConfigTheme}
            section={section}
            navigateTo={navigateTo}
          />
        )
      case HOME_SECTIONS.POY_LEADERBOARD:
        return null
        // Commenting below as we are already rendering POY in LEADERBOARD SECTION
        // return (
        //   <HomeScreenPoyLeaderboard
        //     key={itemKey}
        //     HeaderComponent={HeaderComponent}
        //     containerStyle={[styles.SectionContainer, section.sectionStyle]}
        //     PlotlineWidgetTop={PlotlineWidgetTop}
        //     PlotlineWidgetBottom={PlotlineWidgetBottom}
        //   />
        // )
      case HOME_SECTIONS.MISSIONS:
        return (
          <MissionsHomeProgressCard
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={[styles.SectionContainer, section.sectionStyle]}
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
          />
        )

      case HOME_SECTIONS.OFC_MISSIONS:
        return (
          <HomeScreenOfcRewards
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={[styles.SectionContainer, section.sectionStyle]}
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
          />
        )

      case HOME_SECTIONS.PERSONALISED_TARGET:
        return (
          <PersonalisedTargetsHomeScreenTileV2
            key={itemKey}
            containerStyle={[styles.SectionContainer, section.sectionStyle]}
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
          />
        )

      case HOME_SECTIONS.RECENTLY_PLAYED:
        return (
          <RecentlyPlayedGames
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={[styles.SectionContainer, styles.SectionContainerRecentlyPlayed, section.sectionStyle]}
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
          />
        )

      case HOME_SECTIONS.KYC:
        return (
          <HomeScreenKyc
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={[styles.SectionContainer, section.sectionStyle]}
            section={section}
            screenMargin={screenMargin}
            customButtonTextStyle={homeConfigTheme.buttonTextStyle}
            appLanguage={appLanguage}
            homeBanners={homeBanners}
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
          />
        )

      case HOME_SECTIONS.SIT_AND_GO:
        return (
          <SngListCompact
            showCustomScrollbar={section?.showCustomScrollbar}
            key={itemKey}
            HeaderComponent={HeaderComponent}
            containerStyle={styles.SectionContainer}
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
          />
        )

      case HOME_SECTIONS.UPDATE_USERNAME:
        return (
          <UpdateUsernameBanner
            key={itemKey}
            containerStyle={[styles.SectionContainer, section.sectionStyle]}
            PlotlineWidgetTop={PlotlineWidgetTop}
            PlotlineWidgetBottom={PlotlineWidgetBottom}
          />
        )

      case HOME_SECTIONS.PSL_WIDGET:
        return <PSLWidget isPSLHome={false} containerStyle={section.sectionStyle}/>

      case HOME_SECTIONS.MY_TICKETS:
        return <MyTicketsWidget containerStyle={section.sectionStyle} />

      default:
        if (homeBanners[section.itemsKey]?.length || section.force) {
          return (
            <>
              {PlotlineWidgetTop}
              <View key={itemKey} style={[styles.SectionContainer, section.sectionStyle]}>
                {HeaderComponent}
                <HomeScreenSectionBody
                  section={section}
                  screenMargin={screenMargin}
                  customButtonTextStyle={homeConfigTheme.buttonTextStyle}
                  navigateTo={navigateTo}
                  appLanguage={appLanguage}
                  homeBanners={homeBanners}
                  scrollY={scrollY}
                />
              </View>
              {PlotlineWidgetBottom}
            </>
          )
        }
    }
  }
  return null
}

export const HomeScreenSection = memo(HomeScreenSectionComponent)
