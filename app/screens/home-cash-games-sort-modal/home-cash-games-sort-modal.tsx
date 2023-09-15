import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import cloneDeep from 'lodash/cloneDeep'

import { AnimationType, CustomPressable, CustomText, CustomTouchableOpacity, IconHeader, ScreenHeader, SwipeModal, Icon } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './home-cash-games-sort-modal.styles'
import { CASH_SORT_BY } from '@constants'
import { ModalAnimation, ModalType } from '@baazi-games/rn-components-swipe-modal'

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
      {CASH_SORT_BY.map((el, i) => {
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
            <CustomText style={[styles.SelectionTitle, checked && styles.SelectionTitleChecked]}>{el.label}</CustomText>
            <Icon name={checked ? 'radio-checked' : 'radio-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
          </CustomPressable>
        )
      })}
    </View>
  )
}

interface HomeCashGamesFilterModalProps {
  isVisible: boolean
  onModalClose: () => void
  filterDetails: any
}

export const HomeCashGamesSortModal = observer((props:HomeCashGamesFilterModalProps) => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isVisible, onModalClose, filterDetails } = props

  const filter = filterDetails

  const [form, setForm] = useState(cloneDeep(filter))

  const onSubmit = () => {
    store.HomeCashGamesGroupsStore.filterDetails.applyFilter(form)
    store.HomeCashGamesGroupsStore.aofFilterDetails.applyFilter(form)
    store.HomeCashGamesGroupsStore.superHoldemFilterDetails.applyFilter(form)
    store.HomeCashGamesGroupsStore.zoomFilterDetails.applyFilter(form)
    onModalClose?.()
  }

  const onClear = useRef(() => {
    store.HomeCashGamesGroupsStore.filterDetails.resetFilter()
    store.HomeCashGamesGroupsStore.aofFilterDetails.resetFilter()
    store.HomeCashGamesGroupsStore.superHoldemFilterDetails.resetFilter()
    store.HomeCashGamesGroupsStore.zoomFilterDetails.applyFilter(form)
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
      <CustomText style={styles.ClearAllButton}>Clear All</CustomText>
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
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ damping: 12, mass: 0.55 }}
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
            <CustomText style={styles.ApplyFilter}>Apply</CustomText>
          </CustomPressable>
        </View>
      </View>
    </SwipeModal>
  )
})
