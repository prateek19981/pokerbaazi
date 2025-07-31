import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity, CustomView, ReanimatedScrollView } from '@components'
import { TOURNEY_DETAILS_DETAILS_PADDING, TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { getDate, getTime } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, useCallback, useMemo, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import Reanimated, { FadeInDown, FadeInLeft, useAnimatedRef } from 'react-native-reanimated'
import { TOURNEY_REQUESTS, TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2/tourney-details'
import { DetailsBottomContainer } from '../details-bottom-container/details-bottom-container'
import { DetailsTopContainer } from '../details-top-container/details-top-container'
import { TabScreenProps } from '../tab-screen.props'
import { makeStyles } from './details.styles'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'
import { DATE_FORMAT, getFormattedDate, IDynamicLobbyData } from '@services'
import { getImage } from '@assets'
import { MSITE_PAGES } from '../../../m-site'

interface ISatelliteToComponentProps {
  tourneyDetails: TTourneyDetailsV2Type
}

const SatelliteToComponent: FC<ISatelliteToComponentProps> = observer((props): JSX.Element | null => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()

  const { tourneyDetails } = props

  const parentTourney: TourneyType | undefined = tourneyDetails?.parentTourney || (undefined as unknown as TourneyType)
  const { specialTourneyData } = store.AppStaticConfigStore?.tournamentConfig || {}
  const isTrophyCabinetEnabled = store.AppStaticConfigStore?.trophyCabinetConfig?.enabled

  const { isMultiDay = false, isFinalDay = false } = tourneyDetails.dynamicLobbyData as IDynamicLobbyData

  const onParentTourneyPress = useRef((pressedParentTourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetails', { tourney: pressedParentTourney })
    navigation.dispatch(pushAction)
  }).current

  const openSatelliteExplanation = useCallback(() => {
    if (isMultiDay) {
      navigation.navigate('MSite', {
        mSiteFileName: MSITE_PAGES.TOURNEY_QUALIFIERS
      })
    } else {
      navigation.navigate('HomeTourneySatelliteExplanation')
    }
  }, [isMultiDay])

  const openParentTourney = useCallback(() => {
    if (!!onParentTourneyPress && parentTourney) {
      onParentTourneyPress(parentTourney)
    }
  }, [parentTourney, onParentTourneyPress])

  const tourneyStartTime = `${parentTourney?.startTime ? `${getDate(parentTourney.startTime)} ${getTime(parentTourney.startTime)}` : ''}`

  if (!parentTourney) {
    return null
  }

  return (
    <Reanimated.View entering={FadeInLeft}>
      <CustomTouchableOpacity onPress={openParentTourney} >
        <CustomShadowedView style={styles.SatelliteToContainer}>
          <View style={styles.SatelliteTopContainer}>
            <CustomImage source={PokerGameUtils.getTourneyIcon(parentTourney, specialTourneyData, isTrophyCabinetEnabled)} style={styles.SatelliteToImage} />
            <View style={styles.SatelliteToNameContainer}>
              <CustomFastText numberOfLines={1} style={styles.LinkText}>
                {isMultiDay && !isFinalDay ? 'Entry to ' : 'Satellite to '}
                <CustomFastText style={[styles.LinkText, styles.ParentTournamentName]}>
                  {parentTourney?.tourneyShortName || parentTourney?.tourneyName || 'Parent Tournament'}
                </CustomFastText>
              </CustomFastText>
              <CustomFastText numberOfLines={1} style={styles.LinkTimeText}>
                {'Starts on '}
                <CustomFastText style={[styles.LinkTimeText, styles.ParentTournamentTime]}>{tourneyStartTime}</CustomFastText>
              </CustomFastText>
            </View>
          </View>
          <View style={styles.SatelliteBottomContainer}>
            <CustomTouchableOpacity style={styles.SatelliteFooterContainer} onPress={openSatelliteExplanation}>
              <CustomFastText style={styles.SatelliteFooterText}>{isMultiDay && !isFinalDay ? 'What are Qualifiers' : 'What are Satellites & Flights'}</CustomFastText>
            </CustomTouchableOpacity>
            <View style={styles.SatelliteBottomSeparator} />
            <CustomTouchableOpacity style={styles.SatelliteFooterContainer} onPress={openParentTourney}>
              <CustomFastText style={styles.SatelliteFooterText}>View Details</CustomFastText>
            </CustomTouchableOpacity>
          </View>
        </CustomShadowedView>
      </CustomTouchableOpacity>
    </Reanimated.View>
  )
})

interface IPauseMessageDialogProps {
  tourneyDetails: TTourneyDetailsV2Type
  styles: ReturnType<typeof makeStyles>
}

const PauseMessageDialog: FC<IPauseMessageDialogProps> = observer((props): JSX.Element | null => {
  const store = useStores()
  const { willPausePlaceholderLabel, willResumePlaceholderLabel } = store.AppStaticConfigStore?.tournamentConfig ?? {}

  const { tourneyDetails, styles } = props
  const { pauseResponseData, tournamentStatus } = tourneyDetails.dynamicLobbyData as IDynamicLobbyData ?? {}

  const displayText = useMemo(() => {
    const epochTimeToResume = pauseResponseData?.nextPauseData?.epochTimeToResume ?? 0
    const location = pauseResponseData?.resumeLocation
    if (!willPausePlaceholderLabel || !willResumePlaceholderLabel || (!location && epochTimeToResume < Date.now())) return null

    const dateTime = getFormattedDate(epochTimeToResume, DATE_FORMAT.DO_MMM_at_H_MM_A)
    const playerCount = pauseResponseData?.nextPauseData?.numberOfPlayers ?? 0

    const replaceVariablesInText = (text: string, locationPrefix: string): string =>
      text.replace('__PLAYER_COUNT__', `${playerCount}`).replace('__RESUME_TIME__', dateTime).replace(' __LOCATION__', `${location ? locationPrefix.concat(location) : '' }`)

    if (tournamentStatus === TOURNEY_LIST_STATUS.PAUSED) {
      return replaceVariablesInText(willResumePlaceholderLabel, ' in ')
    } else {
      return replaceVariablesInText(willPausePlaceholderLabel, ' offline in ')
    }
  }, [pauseResponseData, tournamentStatus, willPausePlaceholderLabel, willResumePlaceholderLabel])

  if (!displayText) return null

  return <Reanimated.View entering={FadeInLeft}>
    <CustomShadowedView style={styles.PauseDialogContainer}>
      <CustomView style={styles.PauseView}>
        <CustomImage source={getImage('stop_watch')} style={styles.PauseIcon}/>
        <CustomFastText style={styles.PauseDescription}>{displayText}</CustomFastText>
      </CustomView>
    </CustomShadowedView>
  </Reanimated.View>
})

export const Details: React.FunctionComponent<TabScreenProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, onScrollListener, getTourneyDetails, showBubbleProtectionModal, showBlindsRollbackModal, showFTBreakModal } = props

  const [isRefreshing, setIsRefreshing] = useState(false)

  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()

  const onRefresh = useRef(async () => {
    setIsRefreshing(true)
    await getTourneyDetails([TOURNEY_REQUESTS.DYNAMIC_LOBBY_DATA])
    setIsRefreshing(false)
  }).current

  useFocusEffect(
    useCallback(() => {
      scrollRef.current?.scrollTo({ y: 0 })
    }, [])
  )

  return (
    <ReanimatedScrollView
      ref={scrollRef}
      style={styles.Container}
      entering={FadeInDown}
      showsVerticalScrollIndicator={false}
      onScroll={onScrollListener}
      refreshControl={
        <RefreshControl onRefresh={onRefresh} refreshing={isRefreshing} progressViewOffset={TOURNEY_DETAILS_DETAILS_PADDING} />
      }
      contentContainerStyle={styles.ContentContainer}
    >
      <DetailsTopContainer tourneyDetails={tourneyDetails} />
      <SatelliteToComponent tourneyDetails={tourneyDetails} />
      <PauseMessageDialog styles={styles} tourneyDetails={tourneyDetails}/>
      <DetailsBottomContainer tourneyDetails={tourneyDetails} showBubbleProtectionModal={showBubbleProtectionModal} showBlindsRollbackModal={showBlindsRollbackModal} showFTBreakModal={showFTBreakModal} />
    </ReanimatedScrollView>
  )
})
