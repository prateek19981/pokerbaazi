import React from 'react'
import { styles } from './poker-tv-section-header.styles'
import { CustomPressable, CustomText, CustomView } from '@components'
import { TITLE_TYPE } from '@constants'
import { translate } from '@translate'

interface PokerTvSectionHeaderProps {
  headerTitle: string
  navigateTo?: FunctionType
  headerContainerStyle?: any
  headerTitleStyle?: any
  showButton?: boolean
  buttonTitle?: string
  buttonTitleStyle?: any
  titleType?: TITLE_TYPE
  sectionTitle?: string
  tab: string
}

export const PokerTvSectionHeader = (props: PokerTvSectionHeaderProps) => {
  const {
    headerTitle,
    navigateTo,
    headerContainerStyle,
    headerTitleStyle,
    showButton = true,
    buttonTitle = translate(`pokerTv.viewAll`),
    buttonTitleStyle,
    titleType = TITLE_TYPE.mainTitle,
    sectionTitle = '',
    tab = '',
  } = props
  return (
    <CustomView testID={`${tab}-${sectionTitle}`} style={[styles.HeaderStyle, headerContainerStyle]}>
      <CustomText
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[titleType === TITLE_TYPE.mainTitle ? styles.MainSeriesHeaderTitle : styles.SubSeriesHeader, headerTitleStyle]}
      >
        {headerTitle}
      </CustomText>
      {showButton && (
        <CustomPressable
          testID={`${tab}_${sectionTitle}_${headerTitle}_${buttonTitle}`}
          onPress={navigateTo}
          style={styles.ButtonTitleContainer}
        >
          <CustomText style={[styles.ButtonTitle, buttonTitleStyle]}>{buttonTitle}</CustomText>
        </CustomPressable>
      )}
    </CustomView>
  )
}
