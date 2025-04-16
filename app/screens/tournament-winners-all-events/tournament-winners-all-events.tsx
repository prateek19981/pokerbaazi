import {
  CustomFastText,
  CustomFlatList,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomView,
  Icon,
  LoadProgress,
  ScreenHeader
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { images, TRACK_EVENTS, trackEventCleverTapWithJustExtraParams } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { IpmErrorScreen } from '../tournament-winners/components/ipm-error-screen/ipm-error-screen'
import { styles } from './tournament-winners-all-events.styles'
import { JSX } from 'react'

interface TournamentItem {
  tournamentName: string
  entries: number
}
interface TournamentDayItem {
  date: string
  tournaments: Array<TournamentItem>
}

export const TournamentWinnersAllEvents = observer(() => {
  const [activeSection, setActiveSection] = useState<number | null>(null)
  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState([])
  const store = useStores()

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    const _data = await store.TournamentWinnersStore.fetchAllTournamentEvents()
    if (_data) {
      setData(_data?.allEventsList)
    }
    setIsLoading(false)
  }

  // Toggle active section
  const toggleSection = (index: number): void => {
    setActiveSection(activeSection === index ? null : index)
  }

  const renderTourneyDayHeader = useCallback(
    (section: TournamentDayItem, index: number) => {
      const isActive = index === activeSection
      const borderBottomWidth = isActive || index === data?.length - 1 ? 0 : 1
      const borderBottomEndRadius = isActive ? 0 : 16
      const borderBottomStartRadius = isActive ? 0 : 16
      const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }

      return (
        <TouchableOpacity onPress={() => toggleSection(index)} activeOpacity={1}>
          <View style={[styles.TournamentHeaderContainer, { borderBottomWidth, borderBottomEndRadius, borderBottomStartRadius }]}>
            <View style={styles.DayTextContainer}>
              <CustomFastText style={styles.TournamentDayText}>{`Day ${index + 1}: `}</CustomFastText>
              <CustomFastText style={styles.TournamentDateText}>{section.date}</CustomFastText>
            </View>
            <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={colors.palette.black212} />
          </View>
        </TouchableOpacity>
      )
    },
    [activeSection, colors.palette.transparent, styles, toggleSection]
  )

  const renderTourneyList = useCallback(
    (section: TournamentDayItem, index: number) => {
      if (index !== activeSection) return null

      const onPressTourneyItem = (tournamentId: number, tournamentName: string): void => {
        trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.IPM_ALL_EVENTS_TOURNAMENT_CLICKED, store.AuthStore, {
          tournamentName
        })
        navigation.navigate('TournamentWinnersFinalTable', { tournamentId })
      }

      const keyExtractor = (item: TournamentItem): string => `tournament-item-${item.tournamentName}`

      const renderItem = ({ item }): JSX.Element => (
        <CustomPressable onPress={() => onPressTourneyItem(item?.tournamentId, item?.tournamentName)} style={styles.TourneyItemContainer}>
          <CustomFastText style={styles.TournamentName}>{item?.tournamentName}</CustomFastText>
          <CustomView style={styles.EntriesContainer}>
            <CustomImage style={styles.PlayerIcon} resizeMode={'cover'} source={images.image_games_tournament_players} />
            <CustomFastText style={styles.EntriesText}>{'Entries: '}</CustomFastText>
            <CustomFastText style={[styles.EntriesText, styles.EntriesCount]}>{item?.tournamentEntries}</CustomFastText>
          </CustomView>
        </CustomPressable>
      )

      return <CustomFlatList renderItem={renderItem} data={section.tournaments} keyExtractor={keyExtractor} />
    },
    [activeSection, styles]
  )

  const renderSection = ({ item, index }: { item: TournamentDayItem; index: number }): JSX.Element => (
    <View style={styles.SectionStyle}>
      {renderTourneyDayHeader(item, index)}
      {renderTourneyList(item, index)}
    </View>
  )

  const keyExtractor = (item: TournamentDayItem): string => `tournament-item-${item.date}`

  useEffect(() => {
    fetchData()
    return (): void => setData([])
  }, [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  return (
    <>
      <CustomImageBackground source={images.image_final_table_screen_bg} style={styles.BackgroundImage}>
        <ScreenHeader title={'IPM 2024'} containerStyle={styles.Header} />
        {isLoading
          ? (
            <LoadProgress absoluteCenter={true} />
          )
          : (
            <CustomFlatList
              data={data}
              keyExtractor={keyExtractor}
              renderItem={renderSection}
              contentContainerStyle={styles.ListContentContainer}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={<IpmErrorScreen onPressRetry={onPressRetryButton} />}
            />
          )}
      </CustomImageBackground>
    </>
  )
})
