import React, { useEffect, useRef, useState } from 'react'
import { BackHandler, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useNavigation } from '@react-navigation/native'
import { translate } from '@translate'
import { CustomPressable, CustomView, GenericErrorLottie, Icon, LoadProgress, ScreenHeader } from '@components'
import { Logger, TRACK_EVENTS, images, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { RAFWithReferral, RAFWithoutReferral } from '@screens'

import { styles } from './refer-a-friend.styles'
import { ShareButtonsFooter, RAFLangToggle } from './components'
import { ReferAndEarnNavigator } from '../../navigation/refer-and-earn-navigator'
import { FOCUSED_TAB_LABEL } from '@constants'
import { colors } from '@theme'

export const ReferAFriend: React.FC<any> = observer((props) => {
  const { isTab = false } = props?.route?.params || {}
  const navigation = useNavigation()
  const store = useStores()
  const isReferralStack = !isTab
  const [isLoading, setIsLoading] = useState(false)
  const isAppLanguageEnglish = store.AppStateStore?.isAppLanguageEnglish
  const { isReferree, isReferrer, blockedMessage, rafFocusedTab, showNoReferralOnHome, setShowNoReferralOnHome, clearListData } =
    store?.ReferralStore || {}

  const showFooterTextInHindi = (showNoReferralOnHome || (!showNoReferralOnHome && !isReferrer))
      && !isAppLanguageEnglish && rafFocusedTab !== FOCUSED_TAB_LABEL.RAF_REFERED_BY

  const onBackButtonPress = () => {
    if (showNoReferralOnHome) {
      setShowNoReferralOnHome(false)
    } else {
      navigation.goBack()
    }
  }

  const handleNavigateToHome = useRef(() => {
    navigation.navigate('Home')
  }).current

  useEffect(() =>
    // clear list data
    () => {
      clearListData()
    }
  , [])

  const trackQuestionMarkClicked  = useRef(() => {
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
    navigation.navigate('RAFWithoutReferral', {showHeader: true, showFooter: true})
    trackQuestionMarkClicked()
  }).current

  const RightComponent =
    rafFocusedTab === FOCUSED_TAB_LABEL.RAF_WITHOUT_REFERRAL
      ? (
        <RAFLangToggle />
      )
      : rafFocusedTab === FOCUSED_TAB_LABEL.RAF_WITH_REFERRAL
        ? (
          <CustomPressable onPress={ isReferralStack ? onPressHelp : onPressHelpAtTab }>
            <CustomView style={styles.ToolTipIconContainer}>
              <Icon name={'healp'} size={20} color={colors.palette.white} />
            </CustomView>
          </CustomPressable>
        )
        : (
          <></>
        )

  useEffect(() => {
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

    // cleanup
    return () => backHandler?.remove()
  }, [showNoReferralOnHome])

  const onBlockedTrackEvent = () => {
    trackEventCleverTap(TRACK_EVENTS.RAF_BLOCKED_SCREEN, store.AuthStore, {
      reason: blockedMessage
    }, true, true)
  }

  if (blockedMessage) {
    return (
      <GenericErrorLottie
        detail={blockedMessage}
        isLottie={false}
        isImage={true}
        errorDetailStyle={styles.EmptyListText}
        lottieSource={images.image_referral_empty_screen}
        style={styles.EmptyListImage}
        containerStyle={styles.EmptyListContainer}
        actionText={isReferralStack ? 'Back to Home' : ''}
        buttonStyle={styles.BackToHomeButton}
        onPress={handleNavigateToHome}
        onMount={onBlockedTrackEvent}
      />
    )
  }
  return (
    <View style={styles.Container}>
      {
        isReferralStack
          ?   <ScreenHeader title={translate('referAndEarn.refer&Earn')} onBackButtonPress={onBackButtonPress} rightComponent={RightComponent} />
          :   <ScreenHeader leftComponent={<></>} title={translate('referAndEarn.refer&Earn')} rightComponent={RightComponent}/>
      }
      {
        isLoading
          ? <LoadProgress />
          : showNoReferralOnHome
            ? <RAFWithoutReferral/>
            : isReferree
              ? <ReferAndEarnNavigator isReferrer={isReferrer} swipeEnabled={isReferralStack} />
              : isReferrer
                ? <RAFWithReferral />
                : <RAFWithoutReferral />
      }
      <ShareButtonsFooter
        showHindiText={showFooterTextInHindi}
        style={!isReferralStack ? styles.BottomPaddingFooter : styles.NoBottomPaddingFooter}
      />
    </View>
  )
})
