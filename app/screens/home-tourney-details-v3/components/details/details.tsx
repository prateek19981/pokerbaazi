import { getImage } from '@assets'
import { IParentSattyTourneyData, ITourneyDetails } from '@baazi-games/connector-services'
import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity, ReanimatedScrollView } from '@components'
import { TOURNEY_DETAILS_DETAILS_PADDING } from '@constants'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import React, { FC, JSX, useCallback, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import Reanimated, { useAnimatedRef } from 'react-native-reanimated'
import { TOURNEY_REQUESTS } from '../../../../models/home-tourney-v2/tourney-details.ts'
import { convertParentSattyToTourneyType } from '../../utils/helper'
import { DetailsBottomContainer } from '../details-bottom-container/details-bottom-container'
import { DetailsTopContainer } from '../details-top-container/details-top-container'
import { TabScreenProps } from '../tab-screen.props'
import { makeStyles } from './details.styles'

interface ISatelliteToComponentProps {
  openSatelliteExplanation: () => void
  parentTourneyDetails: IParentSattyTourneyData | undefined | null
  onParentTourneyPress: (pressedParentTourney: IParentSattyTourneyData) => void
}

const SatelliteToComponent: FC<ISatelliteToComponentProps> = (props): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { openSatelliteExplanation, parentTourneyDetails, onParentTourneyPress } = props

  const openParentTourney = useCallback(() => {
    if (!!onParentTourneyPress && parentTourneyDetails) {
      onParentTourneyPress(parentTourneyDetails)
    }
  }, [parentTourneyDetails, onParentTourneyPress])

  return (
    <CustomTouchableOpacity onPress={openParentTourney}>
      <CustomShadowedView style={styles.SatelliteToContainer}>
        <View style={styles.SatelliteTopContainer}>
          <CustomImage source={getImage('tournament_icon_satellite')} style={styles.SatelliteToImage} />
          <View style={styles.SatelliteToNameContainer}>
            <CustomFastText numberOfLines={1} style={styles.LinkText}>
              Satellite to <CustomFastText style={[styles.LinkText, styles.ParentTournamentName]}>{parentTourneyDetails?.tourneyName || 'NPS #67 Tornado 1Cr GTD'}</CustomFastText>
            </CustomFastText>
            <CustomFastText numberOfLines={1} style={styles.LinkTimeText}>
              Starts on <CustomFastText style={[styles.LinkTimeText, styles.ParentTournamentTime]}>{parentTourneyDetails?.tourneyName || '15 Mar, 2025 at 18:30'}</CustomFastText>
            </CustomFastText>
          </View>
        </View>
        <View style={styles.SatelliteBottomContainer}>
          <CustomTouchableOpacity style={styles.SatelliteFooterContainer} onPress={openSatelliteExplanation}>
            <CustomFastText style={styles.SatelliteFooterText}>What are Satellites & Flights</CustomFastText>
          </CustomTouchableOpacity>
          <View style={styles.SatelliteBottomSeparator} />
          <CustomTouchableOpacity style={styles.SatelliteFooterContainer} onPress={openParentTourney}>
            <CustomFastText style={styles.SatelliteFooterText}>View Details</CustomFastText>
          </CustomTouchableOpacity>
        </View>
      </CustomShadowedView>
    </CustomTouchableOpacity>
  )
}

export const Details: React.FunctionComponent<TabScreenProps> = (props) => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, onScrollListener, getTourneyDetails } = props

  const [isRefreshing, setIsRefreshing] = useState(false)

  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { parentTourneyDetails } = tournamentDetails

  const onParentTourneyPress = useRef((pressedParentTourney: IParentSattyTourneyData) => {
    const convertedTourney: TourneyType = convertParentSattyToTourneyType(pressedParentTourney)
    const pushAction = StackActions.push('HomeTourneyDetails', { tourney: convertedTourney })
    navigation.dispatch(pushAction)
  }).current

  const openSatelliteExplanation = useRef(() => {
    navigation.navigate('HomeTourneySatelliteExplanation')
  }).current

  const onRefresh = useRef(async () => {
    setIsRefreshing(true)
    await getTourneyDetails([TOURNEY_REQUESTS.TOURNEY_DETAILS])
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
      showsVerticalScrollIndicator={false}
      onScroll={onScrollListener}
      refreshControl={
        <RefreshControl onRefresh={onRefresh} refreshing={isRefreshing} progressViewOffset={TOURNEY_DETAILS_DETAILS_PADDING} />
      }
      contentContainerStyle={styles.ContentContainer}
    >
      <DetailsTopContainer tourneyDetails={tourneyDetails} />
      {parentTourneyDetails
        ? <SatelliteToComponent parentTourneyDetails={parentTourneyDetails} onParentTourneyPress={onParentTourneyPress} openSatelliteExplanation={openSatelliteExplanation} />
        : null}
      <DetailsBottomContainer tourneyDetails={tourneyDetails} />
    </ReanimatedScrollView>
  )
}
