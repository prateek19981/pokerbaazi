import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData, ITourneyDetails } from '@baazi-games/connector-services'
import { BottomSheetDialogProps, CustomFastText, CustomImage, CustomTouchableOpacity, getTourneyIcon, HEADER_HEIGHT } from '@components'
import { GameVariants, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT, TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { colors, fonts } from '@theme'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, useCallback, useEffect, useState } from 'react'
import { ImageStyle, ScrollView, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { TTourneyDetailsV2Type } from '../../../models/home-tourney-v2'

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
    marginLeft: 12
  } as ViewStyle,

  TagContainer: {
    height: 24,
    marginRight: 8,
    backgroundColor: colors.palette.white008,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8
  } as ViewStyle,

  TagText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle
})

interface ITournamentTagProps {
  label: string
  onPress?: () => void
}

const TournamentTag: FC<ITournamentTagProps> = ({ label, onPress }): JSX.Element => (
  <CustomTouchableOpacity style={styles.TagContainer} onPress={onPress} disabled={!onPress}>
    <CustomFastText style={styles.TagText}>{label}</CustomFastText>
  </CustomTouchableOpacity>
)

interface ITrophyTagProps {
  tourney: TourneyType
}

const TrophyTag = (props: ITrophyTagProps): JSX.Element | null => {
  const store = useStores()
  const isTrophyCabinetEnabled = store.AppStaticConfigStore?.trophyCabinetConfig?.enabled

  const { tourney } = props

  const [trophyIcon, setTrophyIcon] = useState(tourney?.trophyIcon)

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

  return <TournamentTag label={'Trophy Event'} />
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
}

export const TournamentNameContainer: FC<ITournamentNameContainerProps> = observer((props) => {
  const { scrollY, tourney, tourneyDetails } = props
  const { tourneyName = '', tourneyShortName = '' } = props?.tourney || {}
  const store = useStores()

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
  const { tournamentStatus = 0, gameId = 1, numberOfSeats = 8 } = dynamicLobbyData

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const isTourneyFinished = tournamentStatus === TOURNEY_LIST_STATUS.FINISHED

  const { dealDone = false, dealMakingContinue = false, dealMakingEnabled = false  } = tournamentDetails
  const isDealVisible = dealMakingEnabled && (!isTourneyFinished || dealDone)

  const onDealPress = useCallback(() => {
    const data: BottomSheetDialogProps = {
      header: 'Deal Making',
      message: translate(dealMakingContinue ? 'tourney.dealHigherRank' : 'tourney.dealAwardedRank'),
      children: null,
      enableDynamicSizing: true
    }
    store.ToasterStore.showBottomSheetDialog(data, { translate: false })
  }, [dealMakingContinue])

  const seatsLabel = getSeatsLabel(numberOfSeats)

  return (
    <Reanimated.View style={[styles.TournamentNameOuter, opacityStyle]} pointerEvents={'none'}>
      <View style={styles.TournamentImageContainer}>
        <CustomImage
          source={getTourneyIcon(tourney, specialTourneyData, isTrophyCabinetEnabled)}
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
          {isDealVisible ? <TournamentTag label={dealDone ? 'Deal Done' : 'Deal'} onPress={onDealPress} /> : null}
          <TrophyTag tourney={tourney} />
          <TournamentTag label={GameVariants[gameId || 1]} />
          {seatsLabel ? <TournamentTag label={seatsLabel} /> : null}
        </ScrollView>
      </View>
    </Reanimated.View>
  )
})
