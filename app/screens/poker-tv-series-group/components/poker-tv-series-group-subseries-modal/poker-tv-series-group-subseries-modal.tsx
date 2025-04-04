import { CustomText, CustomTouchableOpacity, CustomView, GestureFlatList, Icon, ModalType, SwipeModal } from '@components'
import React from 'react'
import { styles } from './poker-tv-series-group-subseries-modal.styles'
import { colors } from '@theme'
import { translate } from '@translate'

interface SeriesItem {
  id: number
  title: string
  thumbnailUrl: string
  type: string
  contentType: string
}

interface SubseriesModalProps {
  data: { series: SeriesItem[] }
  isVisible: boolean
  hideModal: () => void
  selectedSubseries: ObjectType| null
  setSelectedSubseries: (item: any) => void
}

export const SubseriesModalComponent: React.FC<SubseriesModalProps> = React.memo(({
  isVisible,
  hideModal,
  selectedSubseries,
  setSelectedSubseries,
  data
}) => (
  <SwipeModal
    modalType={ModalType.REANIMATED}
    enableSwipe={true}
    onBackdropPress={hideModal}
    onModalHide={hideModal}
    isVisible={isVisible}
    showHeader={false}
    containerStyle={styles.ModalContainer}
  >
    <GestureFlatList
      bounces={false}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[0]}
      data={data.series}
      keyExtractor={(item, index) => index.toString()}
      ListHeaderComponent={
        <CustomView  style={styles.HeaderContainer}>
          <CustomText style={styles.ModalHeader}>{translate('pokerTv.selectFrom')}</CustomText>
        </CustomView>
      }
      contentContainerStyle={styles.FlatlistContentContainer}
      style={styles.FlatlistContainer}
      renderItem={({ item, index }) => (
        <CustomTouchableOpacity
          onPress={() => setSelectedSubseries(index)}
        >
          <CustomView style={styles.ModalListContainer}>
            <CustomText
              numberOfLines={1}
              style={item?.id === selectedSubseries?.id
                ? styles.ModalListContainerSelectedText
                : styles.ModalListContainerText
              }
            >
              {item?.title}
            </CustomText>
            <Icon
              size={24}
              color={colors.palette.white}
              name={item?.id === selectedSubseries?.id ? 'radio-checked' : 'radio-unchecked'}
            />
          </CustomView>
        </CustomTouchableOpacity>
      )}
    />
  </SwipeModal>
))