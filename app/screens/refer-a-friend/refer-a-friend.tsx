import { CustomPressable, CustomView, Icon, LoadProgress, ScreenHeader } from '@components'
import { FOCUSED_TAB_LABEL } from '@constants'
import { useStores } from '@models'

import { useNavigation } from '@react-navigation/native'
import { RAFWithoutReferral, RAFWithReferral } from '@screens'
import { colors } from '@theme'
import { translate } from '@translate'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { BackHandler, View } from 'react-native'
import { ReferAndEarnNavigator } from '../../navigation/refer-and-earn-navigator'
import { RAFLangToggle, ShareButtonsFooter } from './components'
import { ReferralErrorScreen } from './components/referral-error-screen'

import { styles } from './refer-a-friend.styles'
import { useFocusEffect } from '@react-navigation/core'

export const ReferAFriend: React.FC<any> = observer((props) => {
  const { isTab = false } = props?.route?.params || {}
  const navigation = useNavigation()
  const store = useStores()
  const isReferralStack = !isTab
  const isAppLanguageEnglish = store.AppStateStore?.isAppLanguageEnglish
  const [isLoading, setIsLoading] = useState(true)
  const {
    isReferree,
    rewardBanner,
    isReferrer,
    blockedMessage,
    blockedMessageCode,
    rafFocusedTab,
    showNoReferralOnHome,
    setShowNoReferralOnHome,
    clearListData
  } = store?.ReferralStore || {}

  const showFooterTextInHindi =
    (showNoReferralOnHome || (!showNoReferralOnHome && !isReferrer)) &&
    !isAppLanguageEnglish &&
    rafFocusedTab !== FOCUSED_TAB_LABEL.RAF_REFERED_BY

  const onBackButtonPress = () => {
    if (showNoReferralOnHome) {
      setShowNoReferralOnHome(false)
    } else {
      navigation.goBack()
    }
  }

  useEffect(
    () =>
      // clear list data
      () => {
        clearListData()
      },
    []
  )

  useFocusEffect(() => {
    store.AudioPlayerStore.setPlaying(false)
    return (): void => {
      store.AudioPlayerStore.setPlaying()
    }
  })

  const trackQuestionMarkClicked = useRef(() => {
    try {
      trackEventCleverTap(
        TRACK_EVENTS.RAF_QUESTIONS_MARK_CLICKED,
        store.AuthStore,
        {
          screenName: store.NavigationState.currentRouteName || ''
        },
        true,
        true
      )
    } catch (error) {
      Logger.log('[RAF] error in event RAF_QUESTIONS_MARK_CLICKED', JSON.stringify(error))
    }
  }).current

  const onPressHelp = useRef(() => {
    setShowNoReferralOnHome(true)
    trackQuestionMarkClicked()
  }).current

  const onPressHelpAtTab = useRef(() => {
    navigation.navigate('RAFWithoutReferral', { showHeader: true, showFooter: true })
    trackQuestionMarkClicked()
  }).current

  const RightComponent =
    rafFocusedTab === FOCUSED_TAB_LABEL.RAF_WITHOUT_REFERRAL
      ? (
        <RAFLangToggle />
      )
      : rafFocusedTab === FOCUSED_TAB_LABEL.RAF_WITH_REFERRAL
        ? (
          <CustomPressable onPress={isReferralStack ? onPressHelp : onPressHelpAtTab}>
            <CustomView style={styles.ToolTipIconContainer}>
              <Icon name={'healp'} size={20} color={colors.palette.white} />
            </CustomView>
          </CustomPressable>
        )
        : (
          <></>
        )

  useEffect(() => {
    setIsLoading(true)
    let backHandler
    const backAction = () => {
      setShowNoReferralOnHome(false)
      return true
    }

    if (showNoReferralOnHome) {
      backHandler = BackHandler.addEventListener('hardwareBackPress', backAction)
    } else {
      backHandler?.remove()
    }
    setIsLoading(false)

    // cleanup
    return () => {
      setIsLoading(false)
      backHandler?.remove()
    }
  }, [showNoReferralOnHome])

  const onBlockedTrackEvent = () => {
    trackEventCleverTap(
      TRACK_EVENTS.RAF_BLOCKED_SCREEN,
      store.AuthStore,
      {
        reason: blockedMessage
      },
      true,
      true
    )
  }

  if (isLoading) {
    return <LoadProgress containerStyle={styles.LoadContainer} />
  }

  if (blockedMessage) {
    return (
      <ReferralErrorScreen
        detail={blockedMessage}
        blockedMessageCode={blockedMessageCode}
        actionText={isReferralStack ? 'Back to Home' : ''}
        onMount={onBlockedTrackEvent}
      />
    )
  }

  return (
    <View style={styles.Container}>
      {isReferralStack
        ? (
          <ScreenHeader title={translate('referAndEarn.refer&Earn')} onBackButtonPress={onBackButtonPress} rightComponent={RightComponent} />
        )
        : (
          <ScreenHeader leftComponent={<></>} title={translate('referAndEarn.refer&Earn')} rightComponent={RightComponent} />
        )}
      {showNoReferralOnHome
        ? (
          <RAFWithoutReferral />
        )
        : isReferree
          ? (
            <ReferAndEarnNavigator isReferrer={isReferrer} swipeEnabled={isReferralStack} />
          )
          : isReferrer
            ? (
              <RAFWithReferral />
            )
            : (
              <RAFWithoutReferral />
            )}
      {(isReferree || isReferralStack || isReferrer || showNoReferralOnHome) && rewardBanner?.value > 0 && (
        <ShareButtonsFooter
          showHindiText={showFooterTextInHindi}
          style={!isReferralStack ? styles.BottomPaddingFooter : styles.NoBottomPaddingFooter}
        />
      )}
    </View>
  )
})
