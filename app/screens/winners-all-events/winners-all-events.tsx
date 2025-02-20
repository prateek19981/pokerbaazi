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
import { trackEventCleverTapWithJustExtraParams } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { styles } from './winners-all-events.styles'
import { WinnersErrorScreen } from '../winners/components/winners-error-screen/winners-error-screen'
import { translate } from '@translate'
import { allEventsConfig, winnersConfig } from '../winners/Config/winners-config'
import { TRACK_EVENTS } from '../winners/Events/events'

interface TournamentItem {
  tournamentId: number
  tournamentName: string
  tournamentEntries: number
  tournamentBuyin: number | null
  tournamentStarttime: string | null
}

interface TournamentDayItem {
  date: string
  tournaments: TournamentItem[]
}

export const WinnersAllEvents: React.FC = observer(() => {
  const {
    AllEventsScreen: {
      screenBackgroundImage,
      header,
      card: {
        containerBackgroundColor,
        containerBorderColor,
        title,
        collapseIcon,
        cardItem
      }
    }
  } = allEventsConfig

  const [activeSection, setActiveSection] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState<TournamentDayItem[]>([])
  const navigation = useNavigation()
  const store = useStores()
  const tournamentType =  winnersConfig.WinnerScreen.tournamentType

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    try {
      const response = await store.TournamentWinnersStore.fetchAllTournamentEvents(tournamentType)
      if (response) {
        setData(response.allEventsList)
      }
    } catch (error) {
      console.error('Error fetching tournament events:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleSection = (index: number): void => {
    setActiveSection(activeSection === index ? null : index)
  }

  const renderTourneyDayHeader = (section: TournamentDayItem, index: number): React.JSX.Element => {
    const isActive = index === activeSection
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }

    return (
      <CustomPressable onPress={() => toggleSection(index)} activeOpacity={1}>
        <View style={styles.TournamentHeaderContainer}>
          <View style={styles.DayTextContainer}>
            <CustomFastText style={[styles.TournamentDayText, { color: title.primaryTextColor }]}>
              {`Day ${index + 1}: `}
            </CustomFastText>
            <CustomFastText style={[styles.TournamentDateText, { color: title.secondaryTextColor }]}>
              {section.date}
            </CustomFastText>
          </View>
          <Icon name={collapseIcon.icon} style={[styles.ExpandIcon, transformStyle]} size={16} color={collapseIcon.iconColor} />
        </View>
      </CustomPressable>
    )
  }

  const renderTourneyList = (section: TournamentDayItem, index: number): React.JSX.Element | null => {
    if (index !== activeSection) return null

    const onPressTourneyItem = (tournamentId: number, tournamentName: string): void => {
      trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.FINAL_TABLE_CLICKED, store.AuthStore, { tournamentName })
      navigation.navigate('WinnersFinalTable', { tournamentId })
    }

    const tournamentKeyExtractor = (item: TournamentItem, idx: number): string =>
      `tournament-item-${item.tournamentName}-${idx}`

    const renderItem = ({ item, index }: { item: TournamentItem; index: number }): React.JSX.Element => (
      <CustomPressable
        onPress={() => onPressTourneyItem(item.tournamentId, item.tournamentName)}
        style={[
          index === 0 ? styles.ListContainer : null,
          styles.TourneyItemContainer,
          {
            borderColor: cardItem.containerBorderColor,
            backgroundColor: cardItem.containerBackgroundColor
          }
        ]}
      >
        <CustomFastText style={[styles.TournamentName, { color: cardItem.titleTextColor }]}>
          {item.tournamentName}
        </CustomFastText>
        <CustomView style={styles.EntriesContainer}>
          <CustomView style={styles.ExtraContainer}>
            <CustomImage style={styles.PlayerIcon} resizeMode="contain" source={{ uri: cardItem.cashIamge }} />
            <CustomFastText style={[styles.EntriesText, { color: cardItem.subTitleTextColor }]}>
              {'BUY-IN: '}
            </CustomFastText>
            <CustomFastText style={[styles.EntriesText, styles.EntriesCount, { color: cardItem.subTitleTextColor }]}>
              {`${translate('common.rupee')}${item.tournamentBuyin}`}
            </CustomFastText>
          </CustomView>
          <CustomView style={styles.ExtraContainer}>
            <CustomFastText style={[styles.TimeText, styles.EntriesCount, { color: cardItem.timeTextColor }]}>
              {item.tournamentStarttime}
            </CustomFastText>
          </CustomView>
        </CustomView>
      </CustomPressable>
    )

    return <CustomFlatList renderItem={renderItem} data={section.tournaments} keyExtractor={tournamentKeyExtractor} />
  }

  const renderSection = ({ item, index }: { item: TournamentDayItem; index: number }): React.JSX.Element => (
    <CustomView style={[styles.SectionStyle, { borderColor: containerBorderColor, backgroundColor: containerBackgroundColor }]}>
      {renderTourneyDayHeader(item, index)}
      {renderTourneyList(item, index)}
    </CustomView>
  )

  const sectionKeyExtractor = (item: TournamentDayItem, index: number): string =>
    `tournament-item-${item.date}-${index}`

  useEffect(() => {
    fetchData()
  }, [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  return (
    <CustomView style={styles.ScreenContainer}>
      <CustomImageBackground source={{ uri: screenBackgroundImage }} style={styles.BackgroundImage}>
        <ScreenHeader title={header.title} containerStyle={styles.Header} />
        {isLoading
          ? (
            <LoadProgress absoluteCenter />
          )
          : (
            data?.length > 0 ?
              <CustomFlatList
                data={data}
                keyExtractor={sectionKeyExtractor}
                renderItem={renderSection}
                contentContainerStyle={styles.ListContentContainer}
                showsVerticalScrollIndicator={false}
              />
              : <WinnersErrorScreen onPressRetry={onPressRetryButton} />
          )}
      </CustomImageBackground>
    </CustomView>
  )
})
