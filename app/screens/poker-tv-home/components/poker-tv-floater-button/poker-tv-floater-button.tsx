import React, { useState } from 'react'
import { Text, CustomView, CustomTouchableOpacity, Icon, CustomImage } from '@components'
import { styles } from './poker-tv-floater-button.styles'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'
import { translate } from '@translate'
import { getImage } from '@assets'

export const PokerTvFloaterButton: React.FC = observer(() => {
  const navigation = useNavigation()
  const tabBarHeight = useBottomTabBarHeight()
  const store = useStores()
  const { buttonData } = store.PokerTvStore
  const [isExpanded, setIsExpanded] = useState(false)

  const floatingButtonHeight = tabBarHeight + 44 //  (16 for margin + 28 for nps)

  const seriesList: { title: string; id: number }[] = store.PokerTvStore?.buttonList || buttonData?.series || []
  const highlightedSeries = buttonData?.highlightedSeries

  const firstTwoItems = seriesList.slice(0, 2)
  const isHighlightedInFirstTwo = firstTwoItems.some(item => item?.id === highlightedSeries)
  const isHighlightedInRest = !isHighlightedInFirstTwo && seriesList.some(item => item?.id === highlightedSeries)
  const toggleExpansion = () => {
    setIsExpanded(!isExpanded)
    store?.PokerTvStore.setModalVisibility(true)
  }

  const navigateToVideoListing = (button): void => {
    const params: ObjectType = {
      navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SERIES,
      seriesId: button?.id,
      seriesTitle: button?.title,
      tab: button?.tab || 'VideosSeries'
    }
    if (button?.subSeriesId) {
      params.subSeriesId = button?.subSeriesId
    }
    navigation.dispatch(StackActions.push('PokerTvSeriesDetails', params))
  }
  const showButton = store?.PokerTvStore?.showFloaterButton && seriesList?.length >= 1
  // seriesList length is mandatory, without it, there is no logic to show button
  return (
    showButton && (
      <CustomView testID={'poker-tv-floater-buttons'} style={[styles.ButtonContainerStyle, { bottom: floatingButtonHeight }]}>
        {firstTwoItems.map((button, index) => (
          <CustomTouchableOpacity
            key={`${button?.title}`}
            testID={`poker-tv-floater-buttons-${index + 1}`}
            onPress={() => navigateToVideoListing(button)}
            style={styles.ButtonStyle}
          >
            {highlightedSeries === button?.id &&  <CustomImage source={getImage('poker_tv_red_dot')} style={styles.RedDotIcon} />}
            <Text numberOfLines={1} style={styles.ButtonTextStyle}>{button?.title}</Text>
          </CustomTouchableOpacity>
        ))}
        <CustomTouchableOpacity testID={'poker-tv-floater-buttons-3'} onPress={toggleExpansion} style={styles.MoreButtonContainer}>
          { isHighlightedInRest && <CustomImage source={getImage('poker_tv_red_dot')} style={styles.RedDotIcon} />}
          <Text style={styles.MoreButtonStyle}>{translate('pokerTv.more')}</Text>
          <Icon size={16} color={colors.palette.white} name="ios-arrow-forward" style={{ transform: [{ rotate: '270deg' }] }} />
        </CustomTouchableOpacity>
      </CustomView>
    )
  )
})
