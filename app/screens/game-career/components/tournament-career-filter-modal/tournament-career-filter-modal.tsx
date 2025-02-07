import { Device } from '@baazi-games/rn-utils-device'
import React, { ReactElement, useState } from 'react'
import { View } from 'react-native'

import {
  AnimationType,
  CustomPressable,
  CustomText,
  Icon,
  SwipeModal,
  CustomView
} from '@components'
import { useTheme } from '@theme'
import Svg, { Path } from 'react-native-svg'

import { makeStyles } from './tournament-career-filter-modal.styles.ts'
import { ModalAnimation, ModalType } from '@baazi-games/rn-components-swipe-modal'

interface SortSectionProps {
  filters: string[]
  selectedFilter: string
  onFilterSelect: (filter: string) => void
}

const width = Device.screenWidth

const SortSection = ({ filters, selectedFilter, onFilterSelect }: SortSectionProps): ReactElement => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.RadioGroupContainer}>
      {filters.map((filter, index) => {
        const isChecked = filter === selectedFilter
        return (
          <CustomView key={index}>
            <CustomView style={styles.CheckBoxDivider} />
            <CustomPressable
              useRn={true}
              style={styles.SelectionContainer}
              onPress={() => onFilterSelect(filter)}
              animationType={AnimationType.OPACITY}
            >
              <CustomText style={[styles.SelectionTitle, isChecked && styles.SelectionTitleChecked]}>{filter}</CustomText>
              <Icon name={isChecked ? 'radio-checked' : 'radio-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
            </CustomPressable>
          </CustomView>
        )
      })}
    </View>
  )
}

interface TournamentCareerFilterModalProps {
  isVisible: boolean
  onModalClose: () => void
  filters: string[] // Now expects an array of strings
  selectedNPSYear: string
  setSelectedValue: (value: string) => void
}

export const TournamentCareerFilterModal = (props: TournamentCareerFilterModalProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isVisible, onModalClose, filters, selectedNPSYear, setSelectedValue } = props
  const [selectedFilter, setSelectedFilter] = useState<string>(selectedNPSYear)

  const handleFilterSelect = (filter: string): void => {
    setSelectedValue(filter)
    setSelectedFilter(filter)
    onModalClose()
  }

  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      showHeader={false}
      containerStyle={styles.Container}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ damping: 12, mass: 0.55 }}
    >
      <View style={styles.ContentContainer}>
        <CustomView style={styles.ContentHeaderContainer}>
          <CustomText style={styles.ContentHeader}>Select Year</CustomText>
        </CustomView>
        <Svg width={width} height="1" viewBox={`0 0 ${width} 1`} fill="none">
          <Path d={`M0 0.5 L${width} 0.5`} stroke="#F2F2F2" strokeWidth="0.5" />
        </Svg>
        <SortSection filters={filters} onFilterSelect={handleFilterSelect} selectedFilter={selectedFilter} />
      </View>
    </SwipeModal>
  )
}
