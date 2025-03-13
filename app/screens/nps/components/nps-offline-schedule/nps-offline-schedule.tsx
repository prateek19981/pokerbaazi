import { useNavigation } from '@react-navigation/native'
import React, { useEffect } from 'react'
import { observer } from 'mobx-react-lite'

import {
  CustomView,
  CustomTouchableOpacity,
  Icon,
  CustomFlatList,
  CustomImageBackground,
  CustomText
} from '@components'
import { config } from '@config'
import { colors } from '@theme'
import { getImage } from '@assets'
import { useStores } from '@models'

import AnimatedCard from './components/animated-card'
import { styles } from './nps-offline-schedule.styles.ts'

interface NpsRoundObj {
  status: string
  round: number
  name: string
  date: string
  eventName: string
  players: string
  startingStake: string
  blindsUpIn: string
  description: string
  tableDetails: {
    players: number
    startTime: string
    finalStack: number
    currentStack: number
  }
  pointsCalculationLogic: {
    rank: number
    points: number
  }[]
  additionalStacks: {
    descriptionUp: string
    descriptionDown: string
    stacksRank: {
      [key: string]: number
    }
  }
  pointsCalculationLogicDescription: string
}

export type NullableNpsRoundObj = NpsRoundObj | null

interface NpsOfflineScheduleProps {
  setNPSRound: (npsRound: NullableNpsRoundObj) => void
  sectionTitle: string
  sectionDesc: string
}

export const NPSOfflineSchedule: React.FC<NpsOfflineScheduleProps> = observer((props) => {
  const navigation = useNavigation()

  const { setNPSRound, sectionTitle, sectionDesc } = props

  const store = useStores()
  const [activeCardIndex, setActiveCardIndex] = React.useState<number | null>(null)
  const [offlineRounds, setOfflineRounds] = React.useState<[]>([])
  const { npsPostStaticDetails }: { npsPostStaticDetails: any } = store.NPSStore

  useEffect(() => {
    const { rounds = [] } = npsPostStaticDetails
    setOfflineRounds(rounds)

    // Find index of the round with today's date
    const today = new Date().toISOString().split('T')[0]
    const todayIndex = rounds.findIndex((round: NullableNpsRoundObj) => round?.date === today)

    if (todayIndex !== -1) {
      setActiveCardIndex(todayIndex)
    }
  }, [npsPostStaticDetails])

  const handleToggle = (index: number): void => {
    setActiveCardIndex(prevIndex => (prevIndex === index ? null : index))
  }

  const handleCardPress = (npsRound: NullableNpsRoundObj): void => {
    setNPSRound(npsRound)
  }

  const renderItem = ({ item, index }): React.ReactElement => (
    <AnimatedCard
      data={item}
      expanded={activeCardIndex === index}
      onToggle={() => handleToggle(index)}
      onCardPress={() => handleCardPress(item)}
    />
  )

  const onHowItWorks = (): void => {
    navigation.navigate('BrowserView', {
      uri: config.NPS_OFFLINE_SCHEDULE,
      showHeader: false,
      headerColor: colors.palette.black00,
      backgroundColor: colors.palette.black00
    })
  }

  const listHeader = (): React.ReactElement => (
    <CustomView style={styles.ListHeaderTopContainer}>
      <CustomImageBackground source={getImage('nps_offline_header_bg')} style={styles.ListHeaderContainer} resizeMode={'stretch'}>
        <CustomText numberOfLines={1} style={styles.SubHeader}>{sectionTitle}</CustomText>
        <CustomView style={styles.SubHeaderContainer}>
          <CustomText style={styles.Header}>{sectionDesc}</CustomText>
          <CustomTouchableOpacity style={styles.SubHeaderHowItWorksContainer} onPress={onHowItWorks}>
            <CustomText style={styles.SubHeaderHowItWorks}>How it works</CustomText>
            <Icon name={'header-question'} size={16} color={colors.palette.white} />
          </CustomTouchableOpacity>
        </CustomView>
      </CustomImageBackground>
    </CustomView>
  )

  const listSeparator = (): React.ReactElement => (
    <CustomView style={styles.ListSeparator}/>
  )

  if (!offlineRounds.length) return null

  return (
    <CustomView>
      <CustomFlatList
        style={styles.Container}
        data={offlineRounds}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        ItemSeparatorComponent={listSeparator}
      />
    </CustomView>
  )
})
