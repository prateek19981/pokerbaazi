import React, { FC } from 'react'
import { styles } from './psl-home.styles'
import { CustomView, PSLWidget, ReanimatedScrollView } from '@components'
import { TimeLineItem } from './components/timeline-item/timeline-item'
import { PSLBanners } from './components/psl-banner/psl-banners'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PSLTabScreenProps } from './psl-tab-screen.props'
import Reanimated, { useAnimatedRef, useAnimatedScrollHandler } from 'react-native-reanimated'
import { PSLFooter } from './components/psl-footer/psl-footer'
import { PSL_HOME_BANNER_HEIGHT } from '@constants'
import { customClampNumWorklet } from './helpers'
import { PslRankBlock } from './components/psl-rank-block/psl-rank-block'

export const PSLOverview: FC<PSLTabScreenProps> = observer((props): React.JSX.Element => {
  const { scrollY } = props
  const store = useStores()
  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()
  const { pslHome, showWidgetOnPSLHome } = store.AppStaticConfigStore?.pslConfig ?? {}
  const { userTickets, isAuctionStarted, userRank } = store.PSLStore
  const isKycDone = store.UserStore?.isKycDone ?? false
  const showClaimButton = isKycDone && !userTickets?.isClaimed

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = customClampNumWorklet(y, 0, PSL_HOME_BANNER_HEIGHT)
  })

  const timeLineSkipArray = showClaimButton || !isKycDone ? [] : [0, 1]
  return (
    <>
      <ReanimatedScrollView
        bounces={false}
        nestedScrollEnabled={true}
        ref={scrollRef}
        style={styles.Container}
        showsVerticalScrollIndicator={false}
        onScroll={onScrollListener}
        contentContainerStyle={styles.ContentContainer}
      >
        <CustomView style={styles.OverViewContainer}>
          <CustomView style={styles.TimeLineWrap}>
            {timeLineSkipArray.length > 0 && showWidgetOnPSLHome ? <CustomView style={styles.WidgetContainer}><PSLWidget isPSLHome={true}  /></CustomView> : null}
            {pslHome?.timeLine?.map((item, i) => (
              <TimeLineItem
                index={i}
                skipIndexs={timeLineSkipArray}
                showClaimCta={showClaimButton}
                key={item.title}
                timelineItem={item}
                isLast={i === pslHome?.timeLine?.length - 1}
              />
            ))}
          </CustomView>
          {isAuctionStarted && userRank ? <PslRankBlock /> : null}
          <PSLBanners />
        </CustomView>
      </ReanimatedScrollView>
      <PSLFooter currentTab={0} />
    </>
  )
})
