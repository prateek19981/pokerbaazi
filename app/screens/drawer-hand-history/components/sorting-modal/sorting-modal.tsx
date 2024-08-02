import { CustomFastText, CustomTouchableOpacity, CustomView, Icon, SwipeModal } from '@components'
import { colors } from '@theme'
import React from 'react'
import { styles } from './sorting-modal.styles'

interface SortingModalProps {
  title: string
  options: Array<{ name: string; label: string }>
  isVisible: boolean
  handleModalClose: () => void
  handleSelect: (optionName: string) => void
  selectedOption: string
}

export const SortingModal: React.FC<SortingModalProps> = ({
  title,
  options,
  isVisible,
  selectedOption,
  handleModalClose,
  handleSelect
}) => (
  <SwipeModal
    tag={'HandHistoryFilterDialogue'}
    isVisible={isVisible}
    onBackdropPress={handleModalClose}
    slideDirection={'bottom'}
    animationOffset={-500}
    showHeader={false}
    containerStyle={styles.FilterModalContainer}
    contentContainerStyle={styles.FilterModalContentContainer}
  >
    <CustomView style={styles.FilterModal}>
      <CustomView style={styles.TitleContainer}>
        <CustomFastText style={styles.FiltersHeading}>{title}</CustomFastText>
      </CustomView>
      {options?.map((option, index) => (
        <CustomTouchableOpacity
          key={option?.name}
          onPress={() => handleSelect(option.name)}
          style={[styles.FilterRow, index !== options.length - 1 && styles.BottomBorder]}
        >
          <Icon
            name={selectedOption === option.name ? 'radio-checked' : 'radio-unchecked'}
            size={18}
            color={selectedOption === option.name ? colors.palette.blue67 : colors.palette.gre7A7}
          />
          <CustomFastText style={styles.FilterRowText}>{option?.label}</CustomFastText>
        </CustomTouchableOpacity>
      ))}
    </CustomView>
  </SwipeModal>
)
