import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, StyleSheet, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import cloneDeep from 'lodash/cloneDeep'

import { CheckBox, CustomAnimatedText, CustomText, CustomTouchableOpacity, IconHeader, ScreenHeader, SwipeModal } from '@components'
import { useStores } from '@models'
import { fonts, Icon, useTheme } from '@theme'

import { categoryFilterValues, filterOptions, formatFilterValues, gameTypeFilterValues, sortByValues, buyInFilterValues } from './home-tourney-filter-modal.presets'

import { makeStyles, MENU_ITEM_HEIGHT } from './home-tourney-filter-modal.styles'

interface HomeTourneyFilterModalProps {
  isVisible: boolean
  onModalClose: () => void
}

export const HomeTourneyFilterModal = observer((props:HomeTourneyFilterModalProps) => {

  const { isVisible, onModalClose } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const filter = store.HomeTourneysListStore.filterDetails

  const animCurrentSection = useRef(new Animated.Value(0)).current
  const [form, setForm] = useState<any>(cloneDeep(filter))
  const [currentSection, setCurrentSection] = useState(0)

  const onSubmit = () => {
    onModalClose?.()
    store.HomeTourneysListStore.filterDetails.applyFilter(form)
  }

  const onClear = useRef(() => {
    store.HomeTourneysListStore.filterDetails.resetFilter()
    setForm(cloneDeep(filter))
  }).current

  const getNumSelectedFilters = (options = []) => {
    if (options.length) {
      return options.map(({ key }) => form[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
    }
    return 0
  }

  useEffect(() => {
    if (isVisible) {
      setForm(cloneDeep(filter))
    }
  }, [isVisible])

  const updateValue = useCallback((filterName, value, key = null) => {
    setForm(prevForm => {
      let newForm: ObjectType

      switch (filterName) {
        case 'sortBy':
          newForm = { ...prevForm, sortBy: value }
          break

        case 'format':
          if (key === 'all') {
            const formatValues = prevForm[filterName]
            // formatFilterValues.forEach(key => { prevForm[key] = value })
            newForm = { ...prevForm, format: formatValues }
          } else {
            newForm = { ...prevForm, [key]: value, all: false }
          }
          break

        default:
          newForm = { ...prevForm, [key]: value }
          break
      }
      return newForm
    })
  }, [])

  const renderFirstFilterSection = () => {
    return (
      <View style={styles.CheckboxFilterContainer}>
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
                checked={el.value === form.sortBy}
                containerStyle={styles.CheckBoxContainerStyle}
                onPress={() => updateValue('sortBy', el.value)}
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
        {formatFilterValues.map((item) => {
          const isSelected = form[item.key]

          return (
            <CustomTouchableOpacity
              key={item.key}
              activeOpacity={1}
              style={styles.SelectionContainer}
              onPress={() => updateValue('format', !isSelected, item.key)}
            >
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                checked={isSelected}
                onPress={() => updateValue('format', !isSelected, item.key)}
                containerStyle={styles.CheckBoxContainerStyle}
                title={item.title}
                fontFamily={fonts.regular}
                textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
              />
            </CustomTouchableOpacity>
          )
        })}
      </View>
    )
  }

  const renderThirdFilterSection = () => {
    return (
      <View style={styles.CheckboxFilterContainer}>
        {gameTypeFilterValues.map(({ title, key }, index) => {
          const isSelected = form[key]

          return (
            <CustomTouchableOpacity
              key={index}
              activeOpacity={1}
              style={styles.SelectionContainer}
              onPress={() => updateValue('gameType', !isSelected, key)}
            >
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                checked={isSelected}
                onPress={() => updateValue('gameType', !isSelected, key)}
                containerStyle={styles.CheckBoxContainerStyle}
                title={title}
                textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
              />
            </CustomTouchableOpacity>
          )
        })}
      </View>
    )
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

  const renderFourthFilterSection = () => {
    return (
      <View style={styles.CheckboxFilterContainer}>
        {categoryFilterValues.map((item, index) => {
          const isSelected = form[item.key]

          return (
            <CustomTouchableOpacity
              key={index}
              activeOpacity={1}
              style={styles.SelectionContainer}
              onPress={() => updateValue('category', !isSelected, item.key)}
            >
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                checked={isSelected}
                onPress={() => updateValue('category', !isSelected, item.key)}
                containerStyle={styles.CheckBoxContainerStyle}
                title={item.title}
                textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
              />
            </CustomTouchableOpacity>
          )
        })}
      </View>
    )
  }

  const renderFifthFilterSection = () => {
    return (
      <View style={styles.CheckboxFilterContainer}>
        {buyInFilterValues.map(({ title, key }, index) => {
          const isSelected = form[key]
          return (
            <CustomTouchableOpacity
              key={index}
              activeOpacity={1}
              style={styles.SelectionContainer}
              onPress={() => updateValue('buyIn', !isSelected, key)}
            >
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                checked={isSelected}
                onPress={() => updateValue('buyIn', !isSelected, key)}
                containerStyle={styles.CheckBoxContainerStyle}
                title={title}
                textStyle={StyleSheet.flatten([styles.SelectionTitle, !isSelected && styles.RadioButtonTitleSelected])}
              />
            </CustomTouchableOpacity>
          )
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
      modelKey: 'format',
      options: formatFilterValues,
    },
    {
      render: renderThirdFilterSection,
      modelKey: 'gameType',
      options: gameTypeFilterValues,
    },
    {
      render: renderFourthFilterSection,
      modelKey: 'category',
      options: categoryFilterValues,
    },
    {
      render: renderFifthFilterSection,
      modelKey: 'buyIn',
      options: buyInFilterValues,
    },
  ]

  const renderFilter = () => {
    if (sections[currentSection]) {
      return sections[currentSection].render()
    }

    return <View />
  }
  return (
    <SwipeModal
      tag={'TourneyFilterModal'}
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      showHeader={false}
      containerStyle={styles.Container}
    >
      <View style={styles.ModalContainer}>
        <ScreenHeader
          title={'Filters'}
          rightComponent={getRightComponent()}
          leftComponent={getLeftComponent()}
          containerStyle={styles.HeaderContainer}
          isModal={true}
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

                  <CustomAnimatedText style={styles.SelectedFilterValue}>
                    {index === 0 && form.sortBy}
                    {numSelectedFilters ? `${numSelectedFilters} Selected` : ''}
                  </CustomAnimatedText>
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
