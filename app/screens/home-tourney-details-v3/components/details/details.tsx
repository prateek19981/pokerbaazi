import {
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomShadowedView,
  CustomTouchable,
  getTourneyIcon,
  ReanimatedScrollView
} from '@components'
import { config } from '@config'
import { TOURNEY_DETAILS_DETAILS_PADDING } from '@constants'
import { useStores } from '@models'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { getDate, getTime } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, useCallback, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import Reanimated, { FadeInDown, FadeInLeft, useAnimatedRef } from 'react-native-reanimated'
import { TOURNEY_REQUESTS, TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2/tourney-details'
import { DetailsBottomContainer } from '../details-bottom-container/details-bottom-container'
import { DetailsTopContainer } from '../details-top-container/details-top-container'
import { TabScreenProps } from '../tab-screen.props'
import { makeStyles } from './details.styles'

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

  const onParentTourneyPress = useRef((pressedParentTourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetails', { tourney: pressedParentTourney })
    navigation.dispatch(pushAction)
  }).current

  const openSatelliteExplanation = useRef(() => {
    navigation.navigate('HomeTourneySatelliteExplanation')
  }).current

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
    <CustomTouchable useRn={false} animated={true} animationType={AnimationType.OPACITY} entering={FadeInLeft} onPress={openParentTourney}>
      <CustomShadowedView style={styles.SatelliteToContainer}>
        <View style={styles.SatelliteTopContainer}>
          <CustomImage source={getTourneyIcon(parentTourney, specialTourneyData, isTrophyCabinetEnabled)} style={styles.SatelliteToImage} />
          <View style={styles.SatelliteToNameContainer}>
            <CustomFastText numberOfLines={1} style={styles.LinkText}>
              {'Satellite to '}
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
          <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} containerStyle={styles.SatelliteFooterContainer} onPress={openSatelliteExplanation}>
            <CustomFastText style={styles.SatelliteFooterText}>What are Satellites & Flights</CustomFastText>
          </TouchableOpacity>
          <View style={styles.SatelliteBottomSeparator} />
          <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} containerStyle={styles.SatelliteFooterContainer} onPress={openParentTourney}>
            <CustomFastText style={styles.SatelliteFooterText}>View Details</CustomFastText>
          </TouchableOpacity>
        </View>
      </CustomShadowedView>
    </CustomTouchable>
  )
})

export const Details: React.FunctionComponent<TabScreenProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, onScrollListener, getTourneyDetails, showBubbleProtectionModal } = props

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
      <DetailsBottomContainer tourneyDetails={tourneyDetails} showBubbleProtectionModal={showBubbleProtectionModal} />
    </ReanimatedScrollView>
  )
})
