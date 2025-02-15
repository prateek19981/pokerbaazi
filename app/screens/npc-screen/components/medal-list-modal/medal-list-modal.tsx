import { getImage } from '@assets'
import {
  CustomFlashList,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ModalAnimation,
  ModalType,
  SwipeModal
} from '@components'
import { colors } from '@theme'
import React, { useState } from 'react'
import { makeStyles } from './medal-list-modal.styles'

interface IMedal {
  name: string
  medal: string
}
interface MedalListModalProps {
  medalList: IMedal[]
  setMedalList: FunctionType
}
export const MedalListModal: React.FC<MedalListModalProps> = (props: MedalListModalProps) => {
  const { medalList, setMedalList } = props
  const styles = makeStyles(colors)
  const [isExpanded, setIsExpanded] = useState(false)
  const onModalHide = (): void => {
    setMedalList([])
    setIsExpanded(false)
  }

  const renderItem = ({ item, index }): React.JSX.Element => {
    const medalMapping = {
      gold: 'image_gold_medal',
      silver: 'image_silver_medal',
      bronze: 'image_bronze_medal'
    }
    const medalImage = medalMapping[item?.medal] || 'image_bronze_medal'
    return (
      <CustomView key={index} style={styles.MedalItemContainer}>
        <CustomText style={styles.TournyName} numberOfLines={1}>
          {item?.name}
        </CustomText>
        <CustomImage source={getImage(medalImage)} style={styles.MedalImage} />
      </CustomView>
    )
  }

  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }
  const renderFooter = (): false | React.JSX.Element =>
    !isExpanded &&
    medalList.length > 3 && (
      <CustomView style={styles.ListFooterComponent}>
        <CustomTouchableOpacity style={styles.ViewBox} hitSlop={hitSlop} onPress={() => setIsExpanded(true)}>
          <CustomText style={styles.ViewBoxText}>View More</CustomText>
          <Icon name={'table-arrow-down'} size={8} color={colors.palette.gold7F} />
        </CustomTouchableOpacity>
      </CustomView>
    )

  const scrollViewStyle = { height: 60 * Math.min(3, medalList.length) + 20 }

  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={!!medalList.length}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      enableSwipe={false}
      containerStyle={styles.InfoModalContainer}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
    >
      <CustomView style={styles.MainContainer} testID={'score-dropdown'}>
        <CustomView style={styles.Dragger} />
        <CustomView style={styles.HeaderContainer}>
          <CustomImage source={getImage('image_npc_medals')} style={styles.HeaderMedalImage} />
          <CustomText style={styles.HeaderText}>Medals Won</CustomText>
        </CustomView>
        {!!medalList.length && (
          <CustomFlashList
            scrollEnabled={isExpanded}
            ListEmptyComponent={<></>}
            containerStyle={scrollViewStyle}
            data={isExpanded ? medalList : medalList.slice(0, 3)}
            getItemType={(item) => item.section}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${item.name}-${index}`}
            estimatedItemSize={100}
            ItemSeparatorComponent={() => <CustomView style={styles.SeparatorComponent} />}
            ListFooterComponent={renderFooter}
          />
        )}
      </CustomView>
    </SwipeModal>
  )
}
