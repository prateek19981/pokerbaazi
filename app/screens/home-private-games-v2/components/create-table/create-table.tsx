import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import cloneDeep from 'lodash/cloneDeep'

import {
  CustomFastText,
  CustomTouchableOpacity,
  ReanimatedScrollView,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableImage,
  ScreenHeaderScrollableOverflow,
} from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './create-table.styles'
import { SnackbarStatus } from '@constants'
import { CreateTableSection, ToggleType } from '../create-table-section/create-table-section'
import Reanimated, { useAnimatedRef, useScrollViewOffset } from 'react-native-reanimated'
import { images } from '@utils'
import { IMAGE_RATIO } from '../../home-private-games.style'

export interface CreateTablePropsV2 {
  navigation: any
  route: {
    params: {
      tab?: string
      tableSize?: number,
      miniGameTypeId?: number,
      isAnonymous?: boolean,
      isRit?: boolean,
      maxBuyIn?: number,
      minBuyIn?: number,
      bigBlind?: number,
      smallBlind?: number,
      playerHandTime?: number,
      antiBankingTime?: number,
      sitoutTime?: number,
      isEvChopAllowed?: boolean,
      evChopFeePercentage?: number,
      isStraddle?: boolean,
      isRabbitRunAllowed?: boolean,
      onPress?: (inviteCode: string) => null,
      duplicate?: boolean
    }
  }
}

export const PRIVATE_GAME_TYPE_ID = {
  'TEXAS_HOLDEM': 1,
  'PLO4': 2,
  'PLO5': 17,
  'PLO6': 20,
  'SUPER_HOLDEM': 21,
}

export const PRIVATE_GAME_TYPE = {
  1: 'TEXAS_HOLDEM',
  2: 'PLO4',
  17: 'PLO5',
  20: 'PLO6',
  21: 'SUPER_HOLDEM',
}

export interface ISectionParams {
  key: string,
  title: string,
  type: string,
  selectedIndex?: number,
  maxBuyInIndex?: number,
  isSelected?: boolean,
  options?: { label: string, value: string|number }[]
  hint?: string
}

interface ISection {
  sectionLabel: string,
  sectionType: string,
  sectionParams: {[key: string]: ISectionParams}
}

const getBlindsFromString = (blindString:string) => {
  const value = blindString.split('/')
  const smallBlind = Number(value[0])
  const bigBlind = Number(value[1])
  return { smallBlind, bigBlind }
}

const tableConfig = {
  tableSize: 4,
  miniGameTypeId: 'TEXAS_HOLDEM',
  isAnonymous: false,
  isRit: true,
  maxBuyIn: 100,
  minBuyIn: 20,
  bigBlind: 1,
  smallBlind: 0.5,
  playerHandTime: 15,
  antiBankingTime: 5,
  sitoutTime: 20,
  isEvChopAllowed: false,
  evChopFeePercentage: 0,
  isStraddle: true,
  isRabbitRunAllowed: true
}

const handleDuplicateTable = (props: CreateTablePropsV2["route"]["params"], createTableSectionsV2: ISection[]) => {
  const newForm = cloneDeep(createTableSectionsV2)
  let advancedSelectedValue = false
  let timerSelectedValue = false
  const blinds = `${props.smallBlind}/${props.bigBlind}`
  newForm[0].sectionParams.blinds.selectedIndex = newForm[0].sectionParams.blinds.options.findIndex((option) => option.value === blinds)
  newForm[0].sectionParams.buyIn.selectedIndex = newForm[0].sectionParams.buyIn.options.findIndex((option) => option.value === (props.minBuyIn / props.bigBlind))
  newForm[0].sectionParams.buyIn.maxBuyInIndex = newForm[0].sectionParams.buyIn.options.findIndex((option) => option.value === (props.maxBuyIn / props.bigBlind))
  tableConfig.smallBlind = props.smallBlind
  tableConfig.bigBlind = props.bigBlind
  tableConfig.minBuyIn = props.minBuyIn / props.bigBlind
  tableConfig.maxBuyIn = props.maxBuyIn / props.bigBlind

  for (const setting of newForm) {
    for (const key in setting.sectionParams) {
      if (Object.prototype.hasOwnProperty.call(props, key)) {
        if (props[key] !== tableConfig[key] && setting.sectionType === "toggleButtons") timerSelectedValue = true
        if (props[key] !== tableConfig[key] && setting.sectionType === "toggle") advancedSelectedValue = true
        switch (setting.sectionParams[key].type) {
          case "switch":
            setting.sectionParams[key].isSelected = props[key]
            tableConfig[key] = props[key]
            break
          case "buttons":
            if (key === "miniGameTypeId" && PRIVATE_GAME_TYPE[props[key]]) props[key] = PRIVATE_GAME_TYPE[props[key]]
            setting.sectionParams[key].selectedIndex = setting.sectionParams[key].options.findIndex((option) => option.value === props[key])
            tableConfig[key] = props[key]
            break
        }
      }
    }
  }

  props.duplicate = false

  return { newForm, timerSelectedValue, advancedSelectedValue }
}

export const HomePrivateGamesCreateTable: React.FunctionComponent<CreateTablePropsV2> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const { params } = props.route

  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()
  const scrollOffset = useScrollViewOffset(scrollRef)

  const { createTableSectionsV2, enabledUserIdsForEvChop } = store.AppStaticConfigStore.privateTableConfig

  const duplicateForm = params.duplicate ? handleDuplicateTable(params, createTableSectionsV2) : { newForm: cloneDeep(createTableSectionsV2), timerSelectedValue: false, advancedSelectedValue: false }

  const [form, setForm] = useState<ISection[]>(duplicateForm.newForm)
  const [generalSelected, setGeneralSelected] = useState<boolean>(true)

  const [advancedSelected, setAdvancedSelected] = useState<boolean>(duplicateForm.advancedSelectedValue)
  const [timerSelected, setTimerSelected] = useState<boolean>(duplicateForm.timerSelectedValue)

  const { isCreateTableLoading } = store.HomePrivateGamesV2Store

  const handleCreatePrivateTable = useRef(async () => {
    const evChopUserIds = store.AppStaticConfigStore.privateTableConfig?.enabledUserIdsForEvChop
    if (evChopUserIds?.length && !evChopUserIds.includes(store.AuthStore.userId)) {
      tableConfig.isEvChopAllowed = false
    }
    const res = await store.HomePrivateGamesV2Store.createPrivateTable(tableConfig)
    if (res) {
      const item = { ...res, miniGameTypeId: PRIVATE_GAME_TYPE_ID[res.miniGameTypeId] }
      navigation.goBack()
      navigation.navigate('HomePrivateGamesShareTableModal', { created: true, item, onPress: props.route.params.onPress, onCopied: () => store.ToasterStore.showSnackbar({ status: SnackbarStatus.SUCCESS, error: 'Copied!' }, { translate: false }) })
    }
  }).current

  const resetTable = useRef(() => {
    setForm(cloneDeep(createTableSectionsV2))
    tableConfig.tableSize = 4
    tableConfig.miniGameTypeId = 'TEXAS_HOLDEM'
    tableConfig.isAnonymous = false
    tableConfig.isRit = true
    tableConfig.maxBuyIn = 100
    tableConfig.minBuyIn = 20
    tableConfig.bigBlind = 1
    tableConfig.smallBlind = 0.5
    tableConfig.playerHandTime = 10
    tableConfig.antiBankingTime = 1
    tableConfig.sitoutTime = 20
    tableConfig.isStraddle = true
    tableConfig.isRabbitRunAllowed = true
    tableConfig.isEvChopAllowed = false
    setAdvancedSelected(false)
    setTimerSelected(false)
    setGeneralSelected(true)
  }).current

  const handleSliderValueChange = (value: number, isMinimum?: boolean) => {
    if (isMinimum) {
      form[0].sectionParams.buyIn.selectedIndex = form[0].sectionParams.buyIn.options.findIndex((option) => option.value === value)
      tableConfig.minBuyIn = value
    }
    else {
      form[0].sectionParams.buyIn.maxBuyInIndex = form[0].sectionParams.buyIn.options.findIndex((option) => option.value === value)
      tableConfig.maxBuyIn = value
    }
  }

  const handleStakesSlider = (value: string) => {
    form[0].sectionParams.blinds.selectedIndex = form[0].sectionParams.blinds.options.findIndex((option) => option.value === value)
    const { smallBlind, bigBlind } = getBlindsFromString(value)
    tableConfig.smallBlind = smallBlind
    tableConfig.bigBlind = bigBlind
  }

  const handleOptionChange = (item: ISectionParams, i: number, settingsIndex: number) => {
    setForm(prevForm => {
      const newForm = [...prevForm]
      newForm[settingsIndex].sectionParams[item.key].selectedIndex = i
      tableConfig[item.key] = item.options[i].value
      return newForm
    })
  }

  useEffect(() => { return resetTable }, [])

  const toggleArrow = useCallback(() => {
    setGeneralSelected(!generalSelected)
  }, [generalSelected])

  const onToggleSwitchHandler = (item: ISectionParams, value: boolean, settingsIndex: number) => {
    setForm(prevForm => {
      const newForm = [...prevForm]
      newForm[settingsIndex].sectionParams[item.key].isSelected = value
      tableConfig[item.key] = value
      return newForm
    })
  }

  // Reset advanced settings to default values
  const advancedToggle = (value, settingsIndex) => {
    if (!value) {
      for (const key in form[settingsIndex].sectionParams) {
        onToggleSwitchHandler(form[settingsIndex].sectionParams[key], value, settingsIndex)
      }
    }
    setAdvancedSelected(value)
  }

  // Reset time settings to default values
  const timeToggle = (value, settingsIndex) => {
    if (!value) {
      for (const key in form[settingsIndex].sectionParams) {
        handleOptionChange(form[settingsIndex].sectionParams[key], 0, settingsIndex)
      }
    }
    setTimerSelected(value)
  }

  const Footer = useMemo(() => {
    return (
      <View style={styles.ButtonsContainer}>
        <CustomTouchableOpacity style={styles.ResetButton} onPress={resetTable}>
          <CustomFastText style={[styles.ButtonText, styles.ResetButtonText]}>Reset</CustomFastText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.StartButton} onPress={handleCreatePrivateTable}>
          {isCreateTableLoading
            ? <ActivityIndicator color={colors.palette.whiteFF} />
            : <CustomFastText style={[styles.ButtonText, styles.StartButtonText]}>Start Table</CustomFastText>
          }
        </CustomTouchableOpacity>
      </View>
    )
  }, [isCreateTableLoading])

  const EmptyFunction = useRef(() => {}).current

  return (
    <View style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollOffset} />
      <ReanimatedScrollView ref={scrollRef} showsVerticalScrollIndicator={true} style={styles.ScrollView} contentContainerStyle={styles.ScrollViewContentContainer}>
        <ScreenHeaderScrollableImage
          scrollY={scrollOffset}
          imageSource={images.image_private_join_header}
          imageRatio={IMAGE_RATIO}
          imageContainerStyle={styles.HeaderImageContainer}
        />
        <View style={styles.EmptyView}>
          {form.map((setting: ISection, index) => {
            const { sectionLabel, sectionType, sectionParams } = setting
            switch (sectionType) {
              case "toggle":
                return (
                  <CreateTableSection
                    key={index}
                    keyIndex={index}
                    shouldShow={advancedSelected}
                    label={sectionLabel}
                    formOptions={sectionParams}
                    handleOptionChange={onToggleSwitchHandler}
                    handleSingleSlider={EmptyFunction}
                    handleDualSlider={EmptyFunction}
                    height={280}
                    toggleType={ToggleType.Switch}
                    switchValue={advancedSelected}
                    onSwitchValueChange={advancedToggle}
                    handleSwitch={onToggleSwitchHandler}
                    enabledUserIdsForEvChop={enabledUserIdsForEvChop}
                  />
                )
              case "toggleButtons":
                return (
                  <CreateTableSection
                    key={index}
                    keyIndex={index}
                    shouldShow={timerSelected}
                    label={sectionLabel}
                    formOptions={sectionParams}
                    handleOptionChange={handleOptionChange}
                    handleSingleSlider={EmptyFunction}
                    handleDualSlider={EmptyFunction}
                    height={360}
                    toggleType={ToggleType.Switch}
                    switchValue={timerSelected}
                    onSwitchValueChange={timeToggle}
                    enabledUserIdsForEvChop={enabledUserIdsForEvChop}
                  />
                )
              default:
                return (
                  <CreateTableSection
                    key={index}
                    keyIndex={index}
                    shouldShow={generalSelected}
                    shouldRotate={generalSelected}
                    onPress={toggleArrow}
                    label={sectionLabel}
                    formOptions={sectionParams}
                    handleOptionChange={handleOptionChange}
                    handleSingleSlider={handleStakesSlider}
                    handleDualSlider={handleSliderValueChange}
                    height={560}
                    toggleType={ToggleType.Arrow}
                    enabledUserIdsForEvChop={enabledUserIdsForEvChop}
                  />
                )
            }
          })}
        </View>
      </ReanimatedScrollView>
      {Footer}
      <ScreenHeaderScrollable scrollY={scrollOffset} title={'Create Table'} dividerOffset={120} />
    </View>
  )
})
