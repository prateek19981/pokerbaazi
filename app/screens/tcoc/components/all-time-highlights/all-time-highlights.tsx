import React, { useEffect, useState } from 'react'
import { CustomImage, CustomImagePreload, CustomText, CustomTouchable, CustomView } from '@components'
import { styles } from './all-time-highlights.styles'
import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const AllTimeHighlights = ({ sectionTitle, sectionDesc, seasons }) => {
  const [selectedSeason, setSelectedSeason] = useState(seasons[0]?.id)
  const store = useStores()

  useEffect(() => {
    const imagesToPreload = seasons?.map((item) => item?.image || '')
    CustomImagePreload(imagesToPreload)
  }, [])

  return (
    <CustomView style={styles.ContainerWrapper}>
      <CustomText style={styles.AllTimeHeading}>{sectionTitle}</CustomText>
      <CustomText style={styles.SubText}>{sectionDesc}</CustomText>
      <CustomView style={styles.TabRow}>
        {seasons.map(season => (
          <CustomTouchable
            key={season.id}
            onPress={() => {
              setSelectedSeason(season.id)
              trackEventCleverTap(TRACK_EVENTS.TCOC_HOMESCREEN_ITEM_CLICKED, store?.AuthStore, {
                Highlight_clicked: season.id
              })
            }}
            style={[
              styles.TabButton,
              selectedSeason === season.id && styles.ActiveTabButton
            ]}
          >
            <CustomText
              style={[
                styles.TabText,
                selectedSeason === season.id && styles.ActiveTabText
              ]}
            >
              {season.id}
            </CustomText>
          </CustomTouchable>
        ))}
      </CustomView>
      <CustomImage
        source={{ uri: seasons.find(s => s.id === selectedSeason)?.image }}
        style={styles.SeasonImage}
        resizeMode="contain"
      />
    </CustomView>
  )
}
