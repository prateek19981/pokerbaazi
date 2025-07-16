import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData, TOURNAMENT_TYPE_MAP } from '@baazi-games/connector-services'
import { getImage } from '@assets'
import { useNavigation } from '@react-navigation/native'
import { CustomFastText, CustomImage, CustomTouchableOpacity, onPressInfo } from '@components'
import { GameVariants, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT, TOURNEY_LIST_STATUS, HEADER_HEIGHT } from '@constants'
import { useStores } from '@models'
import { colors, fonts } from '@theme'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, useEffect, useRef, useState } from 'react'
import { ImageStyle, ScrollView, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { TTourneyDetailsV2Type } from '../../../models/home-tourney-v2'
import { PokerGameUtils } from '../../../screens/poker-tables/poker-table-main/utils'
import { MSITE_PAGES } from '../../../screens/m-site/m-site-pages'

const styles = StyleSheet.create({
  TournamentNameOuter: {
    position: 'absolute',
    top: HEADER_HEIGHT,
    left: 0,
    right: 0,
    borderRadius: 12,
    height: TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT,
    marginLeft: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  TournamentImageContainer: {
    width: 64,
    height: 64,
    backgroundColor: colors.palette.white008,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TournamentImage: {
    width: 48,
    height: 48,
    alignSelf: 'center'
  } as ImageStyle,

  NameInfoContainer: {
    flex: 1,
    height: 64,
    justifyContent: 'center'
  } as ViewStyle,

  TournamentNameText: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.palette.white,
    marginLeft: 12,
    marginRight: 16
  } as TextStyle,

  TagScrollContainer: {
    marginTop: 10,
    flexGrow: 0
  } as ViewStyle,

  TagScrollContentContainer: {
    marginLeft: 12,
    paddingRight: 16
  } as ViewStyle,

  TagContainer: {
    height: 24,
    marginRight: 8,
    backgroundColor: colors.palette.white008,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    flexDirection: 'row'
  } as ViewStyle,

  TagText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  InfoIcon: {
    width: 12,
    height: 12,
    marginLeft: 4
  } as ImageStyle,

  DealMakingContainer: {
    width: '100%'
  } as ViewStyle,

  DealMakingText: {
    flex: 1,
    color: colors.palette.grey4D5,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle

})

interface ITournamentTagProps {
  label: string
  onPress?: () => void
  showInfoIcon?: boolean
}

const TournamentTag: FC<ITournamentTagProps> = ({ label, onPress, showInfoIcon }): JSX.Element => (
  <CustomTouchableOpacity style={styles.TagContainer} onPress={onPress} disabled={!onPress}>
    <CustomFastText style={styles.TagText}>{label}</CustomFastText>
    {showInfoIcon ? <CustomImage style={styles.InfoIcon} source={getImage('image_info')} /> : null}
  </CustomTouchableOpacity>
)

interface ITrophyTagProps {
  tourney: TourneyType
  navigation: any
}

const TrophyTag = (props: ITrophyTagProps): JSX.Element | null => {
  const store = useStores()
  const isTrophyCabinetEnabled = store.AppStaticConfigStore?.trophyCabinetConfig?.enabled

  const { tourney, navigation } = props

  const [trophyIcon, setTrophyIcon] = useState(tourney?.trophyIcon)

  const onPress = (): void => {
    navigation.navigate('MSite', {
      mSiteFileName: MSITE_PAGES.TROPHY_CABINET
    })
  }

  const updateTrophyIcon = async (): Promise<void> => {
    const _trophyIcon = await store.TrophyCabinetStore.fetchTourneyDetailsTrophyIcon(tourney?.tourneyId)
    if (_trophyIcon) setTrophyIcon(_trophyIcon)
  }

  useEffect(() => {
    if (!trophyIcon && tourney.tourneyId) {
      updateTrophyIcon()
    }
  }, [])

  if (!isTrophyCabinetEnabled || !trophyIcon) return null

  return <TournamentTag label={'Trophy/Medal Event'} onPress={onPress} showInfoIcon={true} />
}

const getSeatsLabel = (numberOfSeats: number): string => {
  if (numberOfSeats >= 2 && numberOfSeats <= 8) {
    if (numberOfSeats === 2) {
      return 'Heads-Up'
    } else {
      return `${numberOfSeats}-Max`
    }
  }
  return ''
}

interface ITournamentNameContainerProps {
  tourney: TourneyType
  tourneyDetails: TTourneyDetailsV2Type
  scrollY: SharedValue<number>
  showBubbleProtectionModal: () => void
}

export const TournamentNameContainer: FC<ITournamentNameContainerProps> = observer((props) => {
  const { scrollY, tourney, tourneyDetails, showBubbleProtectionModal } = props
  const { tourneyName = '', tourneyShortName = '' } = props?.tourney || {}
  const store = useStores()
  const navigation = useNavigation()

  const { specialTourneyData } = store.AppStaticConfigStore?.tournamentConfig || {}
  const isTrophyCabinetEnabled = store.AppStaticConfigStore?.trophyCabinetConfig?.enabled

  const opacityStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT * 0.8, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT], [1, 0, 0], Extrapolation.CLAMP),
    transform: [{
      translateY: -scrollY.value
    }]
  }))

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const {
    tournamentStatus = 0,
    gameId = 1,
    numberOfSeats = 8,
    dealMakingEnabled = false,
    dealMakingContinue = false,
    dealDone = false,
    rebuyFinishLevel = 0,
    isTournamentPrizePoolOverlay = false,
    isBubbleProtectionAllowed = false,
    tournamentTypeId,
    isMultiDay = false,
    isFinalDay = false
  } = dynamicLobbyData

  const isTourneyFinished = tournamentStatus === TOURNEY_LIST_STATUS.FINISHED
  const isPSLTourney = tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const isDealVisible = dealMakingEnabled && (!isTourneyFinished || dealDone)

  const DealModal = (): JSX.Element | null => (
    <View style={styles.DealMakingContainer}>
      <CustomFastText style={styles.DealMakingText}>{translate(dealMakingContinue ? 'tourney.dealHigherRank' : 'tourney.dealAwardedRank')}</CustomFastText>
    </View>
  )

  const onDealPress = useRef((): void => {
    onPressInfo(DealModal, false, 'Deal Making')
  }).current

  const seatsLabel = getSeatsLabel(numberOfSeats)

  const satelliteTagLabel: string = tourneyDetails?.parentTourney ? 'Satellite' : ''

  return (
    <Reanimated.View style={[styles.TournamentNameOuter, opacityStyle]}>
      <View style={styles.TournamentImageContainer}>
        <CustomImage
          source={PokerGameUtils.getTourneyIcon(tourney, specialTourneyData, isTrophyCabinetEnabled, true)}
          style={styles.TournamentImage}
          resizeMode={'contain'}
        />
      </View>
      <View style={styles.NameInfoContainer}>
        <CustomFastText numberOfLines={1} style={styles.TournamentNameText}>
          {tourneyShortName || tourneyName || ''}
        </CustomFastText>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={styles.TagScrollContainer}
          contentContainerStyle={styles.TagScrollContentContainer}
        >
          <TrophyTag tourney={tourney} navigation={navigation} />
          {isDealVisible ? <TournamentTag label={dealDone ? 'Deal Agreed' : 'Deal'} onPress={onDealPress} /> : null}
          {isMultiDay ? <TournamentTag label={isFinalDay ? 'Final' : 'Qualifier'} /> : null}
          {isBubbleProtectionAllowed ? <TournamentTag label={'Bubble Protection'} onPress={showBubbleProtectionModal} /> : null}
          {isTournamentPrizePoolOverlay && !isPSLTourney ? <TournamentTag label={'Overlay'} /> : null}
          {seatsLabel ? <TournamentTag label={seatsLabel} /> : null}
          <TournamentTag label={GameVariants[gameId || 1]} />
          <TournamentTag label={rebuyFinishLevel ? 'Re-Entry' : 'Freeze-Out'} />
          {satelliteTagLabel && !isMultiDay ? <TournamentTag label={satelliteTagLabel} /> : null}
        </ScrollView>
      </View>
    </Reanimated.View>
  )
})
