import React, { ReactElement, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'

import { Carousel, LeaderboardWinnings, Pagination } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'

import { HomeScreenSectionHeader } from '../home-screen-section-header'
import { CAROUSEL_ITEM_WIDTH, CAROUSEL_WIDTH, styles } from './home-screen-leaderboard.styles'

interface HomeScreenLeaderboardProps {
  containerStyle: ViewStyle | ViewStyle[]
  HeaderComponent: ReactElement
  PlotlineWidgetTop: ReactElement | null
  PlotlineWidgetBottom: ReactElement | null
  homeConfigTheme: any
  section: any
  navigateTo: any
}

export const HomeScreenLeaderboard = observer((props: HomeScreenLeaderboardProps) => {
  const { homeConfigTheme, section, navigateTo, containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props
  const store = useStores()
  const { currentLBWinnings } = store.UserStore
  const { appSessionCount } = store.AppStateStore
  const username = store.AuthStore.userNickname

  const renderPagination = useCallback(({ data, animatedIndex }) => {
    return data?.length > 1 ? (
      <View style={styles.PaginationContainer}>
        <Pagination paginationDotsColor={colors.palette.white} animatedIndex={animatedIndex} total={data.length} />
      </View>
    ) : null
  }, [])

  if (!currentLBWinnings?.length || appSessionCount <= 10) return null

  let sectionSubTitle = ''

  if (currentLBWinnings[0]) {
    const { rank = 0, paidPlaces = 0 } = currentLBWinnings[0]
    if (rank) {
      if (rank <= paidPlaces) {
        sectionSubTitle = 'Hurray, you are in paid positions!'
      } else {
        sectionSubTitle = 'Play more to rank in paid position!'
      }
    } else {
      sectionSubTitle = 'Start Playing, Get Ranked & Win Big! '
    }
  }

  return (
    <>
      {PlotlineWidgetTop}
      <View style={containerStyle}>
        <HomeScreenSectionHeader
          section={sectionSubTitle ? { ...section, subTitle: sectionSubTitle } : section}
          customMainTitleStyle={homeConfigTheme.mainTitleStyle}
          customSubTitleStyle={homeConfigTheme.subTitleStyle}
          customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
          customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
          customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
          navigateTo={navigateTo}
        />
        <Carousel
          style={styles.BannerContainer}
          contentContainerStyle={styles.BannerContainerContent}
          width={CAROUSEL_WIDTH}
          itemWidth={CAROUSEL_ITEM_WIDTH}
          data={currentLBWinnings}
          renderPagination={renderPagination}
          disableScroll={currentLBWinnings.length === 1}
          renderItem={({ item }) => <LeaderboardWinnings currentLBWinnings={item} username={username} />}
        />
      </View>
      {PlotlineWidgetBottom}
    </>
  )
})
