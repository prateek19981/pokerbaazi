import { CustomButton, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView, Icon, SwipeModal } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useState } from 'react'
import { Keyboard } from 'react-native'
import { makeStyles } from './npc-state-select-modal.styles'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { SearchStateInput } from '../search-state-input/search-state-input'

interface IState {
  name: string
  leaderboardId: number
}

const compareAB = (a: IState, b: IState): number => a.name.localeCompare(b.name)

const stateListItem = (item: IState, selectedNpcState, setSelectedStateIndex: FunctionType): React.JSX.Element => {
  const { name, leaderboardId } = item
  const styles = makeStyles(colors)
  const isSelected = selectedNpcState.leaderboardId === leaderboardId
  return (
    <CustomTouchableOpacity key={leaderboardId} style={styles.FilterRow} onPress={() => setSelectedStateIndex(item)}>
      <Icon
        name={isSelected ? 'radio-checked' : 'radio-unchecked'}
        size={24}
        color={isSelected ? colors.palette.blueF7 : colors.palette.grey999}
      />
      <CustomText style={styles.FilterRowText}>{name}</CustomText>
    </CustomTouchableOpacity>
  )
}

export const NpcStateSelectModal: React.FC = observer(() => {
  const store = useStores()
  const { updateStateSelectModal, stateSelectModalVisible, updateSelectedStateId, selectedNpcState, stateLeaderboards } = store.NPCStore
  const [stateList, setStateList] = useState([...stateLeaderboards].sort(compareAB))

  const onModalHide = (): void => {
    Keyboard.dismiss()
    updateStateSelectModal(false)
  }

  const styles = makeStyles(colors)
  const active = true
  const [selectedState, setSelected] = useState(selectedNpcState)

  const filterStates = (value: string): void => {
    const filteredState = stateLeaderboards.filter((e: IState) => e?.name.toLowerCase().includes(value.toLowerCase()))
    setStateList([...filteredState].sort(compareAB))
  }
  const onApplyState = (): void => {
    const stateName: string = selectedState?.name
    trackEventCleverTap(TRACK_EVENTS.NPC_STATE_SELECTED, store?.AuthStore, { state: stateName })
    updateSelectedStateId(selectedState)
    onModalHide()
  }
  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={stateSelectModalVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      enableSwipe={false}
      containerStyle={styles.InfoModalContainer}
    >
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.Dragger} />
        <CustomText style={styles.StatesText}>Select State</CustomText>
        <CustomView style={styles.SearchBox}>
          <SearchStateInput
            isFilledClearIcon={true}
            clearButtonStyle={styles.SearchBoxStyle}
            inputTextStyle={styles.InputTextStyle}
            searchInputContainer={styles.SearchInputContainer}
            placeholder={'Search'}
            maxLength={40}
            onSearchFilter={(item) => {
              filterStates(item)
            }}
          />
        </CustomView>
        <CustomScrollView style={styles.ScrollView}>
          {stateList.map((item) => stateListItem(item, selectedState, setSelected))}
        </CustomScrollView>
        <CustomView style={styles.ButtonWrapper}>
          <CustomButton title={'Cancel'} titleStyle={styles.ButtonText} containerStyle={styles.ButtonContainer} onPress={onModalHide} />
          <CustomButton
            title={'Apply'}
            disabledTitleStyle={styles.ButtonTitleDisabled}
            disabled={selectedState.leaderboardId === selectedNpcState.leaderboardId || !stateList.length}
            titleStyle={[styles.ButtonText, active ? styles.BlackText : styles.GreyText]}
            containerStyle={[styles.ButtonContainer, styles.GreyBackground]}
            onPress={onApplyState}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
