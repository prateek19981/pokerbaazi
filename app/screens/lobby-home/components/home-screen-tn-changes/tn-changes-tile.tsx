import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './tn-changes-tile.styles'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { getImage } from '@assets'
import { TextStyle } from 'react-native'

interface ITNChangesProps {
  section: HomeSectionType
  customMainTitleStyle: TextStyle
}

export const TNChangesTile: React.FC<ITNChangesProps> = (props) => {
  const {
    section,
    customMainTitleStyle
  } = props

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  return (
    <CustomView style={styles.SectionHeader}>
      <CustomView style={styles.SectionHeaderTextContainer}>
        <CustomImage source={getImage('image_club_union')} style={styles.Icon} resizeMode={'stretch'} />
        <CustomFastText style={[styles.SectionMainTitle, customMainTitleStyle]}>{section.mainTitle}</CustomFastText>
        <CustomImage source={getImage('image_club_union')} style={styles.Icon} resizeMode={'stretch'} />
      </CustomView>
    </CustomView>
  )
}
