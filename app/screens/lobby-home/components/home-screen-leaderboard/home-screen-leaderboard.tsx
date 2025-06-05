import { LeaderboardWinnings, PoyLeaderboardHomeTile, ReanimatedCarousel } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { ForwardedRef, forwardRef, ReactElement, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { HomeScreenSectionHeader } from '../home-screen-section-header'
import { CAROUSEL_WIDTH, styles } from './home-screen-leaderboard.styles'

interface PaginationRef {
  setActiveIndex: (index: number) => void
}

interface PaginationProps {
  noOfItems: number
  section: HomeSectionType
}

const Pagination = forwardRef((props: PaginationProps, ref: ForwardedRef<PaginationRef>) => {
  const { noOfItems, section } = props

  const data = new Array(noOfItems).fill(null)

  const [activeIndex, setActiveIndex] = useState(0)

  useImperativeHandle(ref, () => ({ setActiveIndex }))

  return (
    <View style={[styles.PaginationContainer, section.paginationContainerStyle]}>
      {data.map((_: ObjectType, index: number) => (
        <View key={index} style={ activeIndex === index ? [styles.PaginationActiveDot, section.paginationActiveDotStyle] : [styles.PaginationInActiveDot, section.paginationInActiveDotStyle]} />
      ))}
    </View>
  )
})

interface HomeScreenLeaderboardProps {
  containerStyle: ViewStyle | ViewStyle[]
  HeaderComponent: ReactElement
  PlotlineWidgetTop: ReactElement | null
  PlotlineWidgetBottom: ReactElement | null
  homeConfigTheme: ObjectType
  section: HomeSectionType
  navigateTo: FunctionType
}

export const HomeScreenLeaderboard = observer((props: HomeScreenLeaderboardProps) => {
  const { homeConfigTheme, section, navigateTo, containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props
  const store = useStores()
  const { currentLBWinnings = [] } = store.UserStore
  const { appSessionCount } = store.AppStateStore
  const username = store.AuthStore.userNickname

  const paginationRef = useRef<PaginationRef>(null)
  const currentActiveIndex = useRef<number>(0)

  const poyCurrentUser = store.PoyLeaderboardStore.currentUser

  const newData: ObjectType[] = useMemo(() => {
    const finalData: ObjectType[] = []
    if (poyCurrentUser?.rank) {
      finalData.push({ type: 'POY' })
    }

    if (currentLBWinnings?.length && appSessionCount > 10) {
      currentLBWinnings.forEach((lbWinning: ObjectType) => {
        finalData.push({ type: 'LEADERBOARD', ...lbWinning })
      })
    }
    return finalData
  }, [appSessionCount, currentLBWinnings, poyCurrentUser?.rank])

  const height: number = useMemo(() => {
    let paginationHeight = 0
    const carousalHeight = 205
    if (newData.length) {
      paginationHeight = 20
    }
    return carousalHeight + paginationHeight
  }, [newData])

  const poyEventFunction = useCallback((): void => {
    const isInItm = poyCurrentUser?.prize != '' && poyCurrentUser?.prize != '0'
    let state = 'constant_rank'
    if (isInItm) state = 'in_the_money'
    else if (poyCurrentUser?.rankJump > 0) state = 'up_rank'
    else if (poyCurrentUser?.rankJump < 0) state = 'down_rank'
    trackEventCleverTap(TRACK_EVENTS.POY_HOMEPAGE_BANNER_CLICKED, store?.AuthStore, { state: state })
  }, [poyCurrentUser?.prize, poyCurrentUser?.rankJump])

  const renderItem = useCallback(({ item }) => {
    if (item.type === 'POY') {
      return (
        <PoyLeaderboardHomeTile
          isCalledFromHome
          userName={poyCurrentUser?.username}
          state={poyCurrentUser?.location}
          points={poyCurrentUser?.points}
          rank={poyCurrentUser?.rank}
          scoreJump={poyCurrentUser?.scoreJump}
          rankJump={poyCurrentUser?.rankJump}
          avatarImage={poyCurrentUser?.img}
          winning={poyCurrentUser?.prize}
          eventFunction={poyEventFunction}
        />
      )
    } else {
      return (
        <LeaderboardWinnings currentLBWinnings={item} username={username} />
      )
    }
  }, [poyCurrentUser, poyEventFunction, username])

  const onProgressChange = useCallback((_: number, absoluteProgress: number): void => {
    const newActiveIndex = Math.round(absoluteProgress) % (newData?.length || 1)
    if (newActiveIndex !== currentActiveIndex.current) {
      currentActiveIndex.current = newActiveIndex
      paginationRef.current?.setActiveIndex(newActiveIndex)
    }
  }, [newData?.length])

  if (!newData?.length) return null

  return (
    <>
      {PlotlineWidgetTop}
      <View style={containerStyle}>
        <HomeScreenSectionHeader
          section={section}
          customMainTitleStyle={homeConfigTheme.mainTitleStyle}
          customSubTitleStyle={homeConfigTheme.subTitleStyle}
          customRedirectionContainerStyle={homeConfigTheme.redirectionContainerStyle}
          customRedirectionTextStyle={homeConfigTheme.redirectionTextStyle}
          customRedirectionIconStyle={homeConfigTheme.redirectionIconStyle}
          navigateTo={navigateTo}
        />
        <ReanimatedCarousel
          style={styles.BannerContainer}
          vertical={false}
          autoPlay={false}
          autoPlayInterval={5000}
          width={CAROUSEL_WIDTH}
          height={height}
          data={newData}
          renderItem={renderItem}
          onProgressChange={onProgressChange}
        />
        {newData?.length > 1 ? <Pagination ref={paginationRef} noOfItems={newData.length} section={section} /> : null}
      </View>
      {PlotlineWidgetBottom}
    </>
  )
})
