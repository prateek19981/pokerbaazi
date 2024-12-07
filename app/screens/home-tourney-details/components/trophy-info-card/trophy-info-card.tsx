import { useEffect, useState, JSX } from 'react'
import { useStores } from '@models'
import Reanimated, { FadeInUp } from 'react-native-reanimated'
import { CustomImage, CustomText } from '@components'

import { styles } from './trophy-info-card.style'

interface TrophyInfoCardProps {
  tourney: TourneyType
}

export const TrophyInfoCard = (params: TrophyInfoCardProps): JSX.Element | null => {
  const store = useStores()
  const isTrophyCabinetEnabled = store.AppStaticConfigStore?.trophyCabinetConfig?.enabled

  const { tourney } = params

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

  return (
    <Reanimated.View style={styles.AwardDetailsCard} entering={FadeInUp}>
      <CustomImage resizeMode="contain" source={{ uri: trophyIcon }} style={styles.TrophyIcon} />
      <CustomText style={styles.Text}>Receive Trophy after winning the tournament</CustomText>
    </Reanimated.View>
  )
}
