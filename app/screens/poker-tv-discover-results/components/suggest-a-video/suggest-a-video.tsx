import React, { useEffect, useState } from 'react'
import { Keyboard } from 'react-native'
import { CustomView, CustomTouchableOpacity, CustomText, CustomLottieView, AppFeedbackModal } from '@components'
import { styles } from './suggest-a-video.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Lotties } from '@assets'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useNavigation } from '@react-navigation/core'
import { Portal } from '@gorhom/portal'
import { searchSuggestionFeedback } from '@constants'
import { translate } from '@translate'

export const SuggestAVideo: React.FC<{ screenName: string; query: string }> = observer(({ screenName, query }) => {
  const store = useStores()
  const navigation = useNavigation()
  const { selectedTab } = store.PokerTvStore
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)

  const onSubmitSearchFeedback = (review: string): void => {
    const recommendationCount = store.AppStateStore?.pokerTvSearchRecommendationCount ?? 0
    const newData = {
      pokerTvVideoRecommendation: recommendationCount + 1
    }
    store.AppStateStore.updateUserFireStoreData(newData)
    trackEventCleverTap(TRACK_EVENTS.NO_SEARCH_FEEDBACK, store?.AuthStore, {
      text: review,
      screenName,
      timestamp: Date.now()
    })
  }
  const onFeedbackSubmit = (): void => {
    const currentRouteName = store.NavigationState.currentRouteName
    if (currentRouteName === 'PokerTvDiscover') {
      navigation.goBack()
    } else if (currentRouteName === 'PokerTvDiscoverResults') {
      navigation.goBack()
      navigation.goBack()
    }
  }

  const onFeedbackPress = (): void => {
    Keyboard.dismiss()
    setShowFeedbackModal(true)
  }

  useEffect(() => {
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_NO_RESULT_FOUND, store?.AuthStore, { query, source: selectedTab })
  }, [])
  return (
    <CustomView style={styles.Container}>
      <CustomView>
        <CustomView style={styles.TitleContainer}>
          <CustomText style={styles.Title}>{translate('pokerTv.suggestionTitle')}</CustomText>
        </CustomView>
        <CustomView style={styles.SubTitleContainer}>
          <CustomText style={styles.SubTitle}>{translate('pokerTv.suggestionDesc') }</CustomText>
        </CustomView>
        <CustomTouchableOpacity style={styles.ButtonStyle} onPress={onFeedbackPress}>
          <CustomText style={styles.ButtonText}>{translate('pokerTv.suggestionBtnTitle')}</CustomText>
        </CustomTouchableOpacity>
      </CustomView>
      <Portal name="AppFeedbackPortal">
        <AppFeedbackModal
          isVisible={showFeedbackModal}
          setIsVisible={setShowFeedbackModal}
          showEmojiRatings={false}
          title={searchSuggestionFeedback?.title}
          description={searchSuggestionFeedback?.description}
          placeHolder={searchSuggestionFeedback?.placeHolder}
          submitText={ translate('pokerTv.send')}
          submitSuccessText={translate('pokerTv.done')}
          descriptionStyle={styles.DescriptionStyle}
          onFeedbackSubmit={onSubmitSearchFeedback}
          onFeedbackSuccessSubmit={onFeedbackSubmit}
        />
      </Portal>
      <CustomLottieView style={styles.ImageContainer} source={Lotties.EmojiFeedback3} loop={true} autoPlay={true} />
    </CustomView>
  )
})