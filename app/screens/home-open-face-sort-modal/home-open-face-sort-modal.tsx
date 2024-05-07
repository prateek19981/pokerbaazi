import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import cloneDeep from 'lodash/cloneDeep'

import { AnimationType, CustomPressable, CustomFastText, CustomTouchableOpacity, IconHeader, ScreenHeader, SwipeModal, Icon } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './home-open-face-sort-modal.styles'
import { OFCSortByEnum } from '../../models/home-open-face/home-open-face-list-filter'

const sortByValues = [
  { label: OFCSortByEnum.PLAYERS_HIGH_TO_LOW },
  { label: OFCSortByEnum.PLAYERS_LOW_TO_HIGH },
  { label: OFCSortByEnum.STAKES_HIGH_TO_LOW },
  { label: OFCSortByEnum.STAKES_LOW_TO_HIGH },
]

interface SortSectionProps {
  sortBy: any
  onPress: FunctionType
}

const SortSection = (props: SortSectionProps) => {
  const { sortBy, onPress } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={styles.RadioGroupContainer}>
      {sortByValues.map((el, i) => {
        const checked = el.label === sortBy
        const onItemPress = () => {
          onPress(el.label)
        }
        return (
          <CustomPressable
            key={i}
            useRn={true}
            style={styles.SelectionContainer}
            onPress={onItemPress}
            animationType={AnimationType.OPACITY}
          >
            <CustomFastText style={[styles.SelectionTitle, checked && styles.SelectionTitleChecked]}>{el.label}</CustomFastText>
            <Icon name={checked ? 'radio-checked' : 'radio-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
          </CustomPressable>
        )
      })}
    </View>
  )
}

interface HomeOpenFaceFilterModalProps {
  isVisible: boolean
  onModalClose: () => void
}

export const HomeOpenFaceSortModal = observer((props:HomeOpenFaceFilterModalProps) => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isVisible, onModalClose } = props

  const filter = store.HomeOpenFaceGroupsStore.filterDetails

  const [form, setForm] = useState(cloneDeep(filter))

  const onSubmit = () => {
    store.HomeOpenFaceGroupsStore.filterDetails.applyFilter(form)
    onModalClose?.()
  }

  const onClear = useRef(() => {
    store.HomeOpenFaceGroupsStore.filterDetails.resetFilter()
    setForm(cloneDeep(filter))
  }).current

  const updateValue = useCallback((value) => {
    setForm(prevForm => {
      return {
        ...prevForm,
        sortBy: value,
      }
    })
  }, [])

  useEffect(() => {
    if (isVisible) {
      setForm(cloneDeep(filter))
    }
  }, [isVisible])

  const getRightComponent = () => (
    <CustomTouchableOpacity onPress={onClear}>
      <CustomFastText style={styles.ClearAllButton}>Clear All</CustomFastText>
    </CustomTouchableOpacity>
  )

  const getLeftComponent = () => (
    <IconHeader
      onPress={onModalClose}
      icon={'header-cross'}
      size={34}
      color={colors.inverseBlackWhiteColor}
      style={styles.IconBack}
    />
  )

  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      showHeader={false}
      containerStyle={styles.Container}
      tag={'CashGamesFilterModal'}
    >
      <View style={styles.ContentContainer}>
        <ScreenHeader
          title={'Sort By'}
          rightComponent={getRightComponent()}
          leftComponent={getLeftComponent()}
          containerStyle={styles.HeaderContainer}
          titleColor={colors.inverseBlackWhiteColor}
        />

        <SortSection sortBy={form.sortBy} onPress={updateValue} />
        <View style={styles.ModalButtonContainer}>
          <CustomPressable useRn={true} style={styles.ApplyChangesButtonContainer} onPress={onSubmit}>
            <CustomFastText style={styles.ApplyFilter}>Apply</CustomFastText>
          </CustomPressable>
        </View>
      </View>
    </SwipeModal>
  )
})
