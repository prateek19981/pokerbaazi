import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, StyleSheet, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import cloneDeep from 'lodash/cloneDeep'

import { SwipeModal, CheckBox, CustomTouchableOpacity, ScreenHeader, IconHeader, CustomText, CustomAnimatedText } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles, MENU_ITEM_HEIGHT } from './home-cash-games-filter-modal.styles'

const gameTypeFilterValues = [
  { title: 'Texas', key: 'gameTypeTexas', enabled: true },
  { title: 'PLO', key: 'gameTypePlo', enabled: true },
  { title: '⚡FLASH', key: 'flash', enabled: false }
]
const blindsFilterValues = [
  { title: '⭐ VIP Games', key: 'vip', enabled: false },
  { title: 'Low', key: 'blindsLow', enabled: true },
  { title: 'Mid', key: 'blindsMid', enabled: true },
  { title: 'High', key: 'blindsHigh', enabled: true }
]
const sortByValues = [
  { label: 'Players: Low to High', value: 0, enabled: true },
  { label: 'Players: High to Low', value: 1, enabled: true },
  { label: 'Stakes: Low to High', value: 2, enabled: true },
  { label: 'Stakes: High to Low', value: 3, enabled: true },
]
const filterOptions = [
  'Sort By',
  'Blinds',
  'Game Type',
]

interface HomeCashGamesFilterModalProps {
  isVisible: boolean
  onModalClose: () => void
}

export const HomeCashGamesFilterModal = observer((props:HomeCashGamesFilterModalProps) => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isVisible, onModalClose } = props

  const filter = store.HomeCashGamesGroupsStore.filterDetails

  gameTypeFilterValues.forEach((filter, index) => {
    if (filter.key === 'flash') {
      gameTypeFilterValues[index].enabled = store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled
    }
  })

  blindsFilterValues.forEach((filter, index) => {
    if (filter.key === 'vip') {
      blindsFilterValues[index].enabled = store.AppStaticConfigStore.cashGameConfig.tagsEnabled
    }
  })

  const animCurrentSection = useRef(new Animated.Value(0)).current
  const [form, setForm] = useState(cloneDeep(filter))
  const [currentSection, setCurrentSection] = useState(0)

  const onSubmit = () => {
    onModalClose?.()
    store.HomeCashGamesGroupsStore.filterDetails.applyFilter(form)
  }

  const onClear = useRef(() => {
    store.HomeCashGamesGroupsStore.filterDetails.resetFilter()
    setForm(cloneDeep(filter))
  }).current

  const getNumSelectedFilters = (options = []) => {
    if (options.length) {
      return options.map(({ key }) => form[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
    }
    return 0
  }

  const handleGameTypeFilters = (value) => {
    let filters = {}
    gameTypeFilterValues.forEach((filter) => {
      filters = { ...filters, [filter.key]: value === filter.key }
    })
    return filters
  }

  const updateValue = useCallback((filterName, value, key = null) => {
    setForm(prevForm => {
      let newForm: ObjectType

      switch (filterName) {
        case 'sortBy':
          newForm = {
            ...prevForm,
            sortBy: value,
          }
          break
        case 'gameType':
          newForm = {
            ...prevForm,
            ...handleGameTypeFilters(value)
          }
          break
        default:
          newForm = {
            ...prevForm,
            [key]: value,
          }
          break
      }
      return newForm
    })
  }, [])

  useEffect(() => {
    if (!store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled) {
      store.HomeCashGamesGroupsStore.filterDetails.applyFilter({ flash: false })
    }
  }, [store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled])

  useEffect(() => {
    if (!store.AppStaticConfigStore.cashGameConfig.tagsEnabled) {
      store.HomeCashGamesGroupsStore.filterDetails.applyFilter({ vip: false })
    }
  }, [store.AppStaticConfigStore.cashGameConfig.tagsEnabled])

  useEffect(() => {
    if (isVisible) {
      setForm(cloneDeep(filter))
    }
  }, [isVisible])

  const renderFirstFilterSection = () => {
    return (
      <View style={styles.RadioGroupContainer}>
        {sortByValues.map((el, i) => {
          return (
            <View key={i} style={styles.SelectionContainer}>
              <CheckBox
                title={el.label}
                textStyle={styles.SelectionTitle}
                checkedIcon={<Icon name={'radio-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                uncheckedIcon={<Icon name={'radio-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                checkedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
                uncheckedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
                checked={el.label === form.sortBy}
                containerStyle={styles.CheckBoxContainerStyle}
                onPress={() => updateValue('sortBy', el.label)}
              />
            </View>
          )
        })}
      </View>
    )
  }

  const renderSecondFilterSection = () => {
    return (
      <View style={styles.CheckboxFilterContainer}>
        {blindsFilterValues.map(({ title, key, enabled }) => {
          if (enabled) {
            const isSelected = form[key]
            const textStyle = StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])
            return (
              <CustomTouchableOpacity
                key={title}
                activeOpacity={1}
                style={styles.SelectionContainer}
                onPress={() => updateValue('blinds', !isSelected, key)}
              >
                <CheckBox
                  checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                  uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                  checked={isSelected}
                  onPress={() => updateValue('blinds', !isSelected, key)}
                  containerStyle={styles.CheckBoxContainerStyle}
                  title={title}
                  textStyle={textStyle}
                />
              </CustomTouchableOpacity>
            )
          }
          return null
        })}
      </View>
    )
  }

  const renderThirdFilterSection = () => {
    return (
      <View style={styles.CheckboxFilterContainer}>
        {gameTypeFilterValues.map(({ title, key, enabled }, index) => {
          if (enabled) {
            const isSelected = form[key]
            const textStyle = StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])
            return (
              <CustomTouchableOpacity
                key={index}
                activeOpacity={1}
                style={styles.SelectionContainer}
                onPress={() => updateValue('gameType', key)}
              >
                <CheckBox
                  checkedIcon={<Icon name={'radio-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                  uncheckedIcon={<Icon name={'radio-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                  checked={isSelected}
                  onPress={() => updateValue('gameType', key)}
                  containerStyle={styles.CheckBoxContainerStyle}
                  title={title}
                  textStyle={textStyle}
                />
              </CustomTouchableOpacity>
            )
          }
          return null
        })}
      </View>
    )
  }

  const sections = [
    {
      render: renderFirstFilterSection,
      modelKey: 'sortBy',
      options: [],
    },
    {
      render: renderSecondFilterSection,
      modelKey: 'blinds',
      options: blindsFilterValues
    },
    {
      render: renderThirdFilterSection,
      modelKey: 'gameType',
      options: gameTypeFilterValues
    }
  ]

  const renderFilter = () => {
    if (sections[currentSection]) {
      return sections[currentSection].render()
    }

    return <View />
  }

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
      color={colors.palette.white}
      style={styles.IconBack}
    />
  )

  const getSelectedGameType = () => {
    return gameTypeFilterValues.find(({ key }) => form[key])?.title || ''
  }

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
          title={'Filters'}
          rightComponent={getRightComponent()}
          leftComponent={getLeftComponent()}
          containerStyle={styles.HeaderContainer}
        />

        <View style={styles.FilterCategory}>
          <Animated.View style={styles.FilterOptions}>
            <Animated.View
              style={[
                styles.FilterCategoryIndicator,
                {
                  transform: [
                    {
                      translateY: animCurrentSection.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, MENU_ITEM_HEIGHT],
                      }),
                    },
                  ],
                },
              ]}
            />
            {filterOptions.map((title, index) => {
              const isCurrentSection = currentSection === index
              const { options } = sections[index]
              const numSelectedFilters = getNumSelectedFilters(options)

              return (
                <CustomTouchableOpacity
                  key={index}
                  onPress={() => {
                    setCurrentSection(index)

                    Animated.timing(animCurrentSection, {
                      toValue: index,
                      duration: 200,
                      easing: Easing.inOut(Easing.circle),
                      useNativeDriver: true,
                    }).start()
                  }}
                  activeOpacity={1}
                  style={styles.Filter}
                >
                  <CustomAnimatedText
                    style={[
                      styles.FilterTitle,
                      {
                        color: isCurrentSection ? (colors.inverseBlackWhiteColor) : (isDark ? colors.palette.greyA2 : colors.palette.grey70),
                      },
                    ]}
                  >
                    {title}
                  </CustomAnimatedText>
                  <CustomText style={styles.SelectedFilterValue}>
                    {index === 0 && form.sortBy}
                    {index === 1 && numSelectedFilters ? `${numSelectedFilters} Selected` : ''}
                    {index === 2 && getSelectedGameType()}
                  </CustomText>
                </CustomTouchableOpacity>
              )
            })}
          </Animated.View>
          <View style={styles.FilterOptionsTab}>{renderFilter()}</View>
        </View>
        <View style={styles.ModalButtonContainer}>
          <View style={styles.ApplyButton}>
            <CustomTouchableOpacity style={styles.ApplyChangesButtonContainer} onPress={onSubmit}>
              <CustomText style={styles.ApplyFilter}>Apply</CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
})
