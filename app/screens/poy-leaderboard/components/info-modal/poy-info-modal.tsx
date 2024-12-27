import { CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './poy-info-modal.styles.ts'

interface IRgInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  title: string
  subTitle: string
}

const PoyInfoModal: React.FunctionComponent<IRgInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, title, subTitle } = props

  return (
    <SwipeModal
      tag={'PoyInfoModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.InfoDetailsContainer}>
        <CustomText style={styles.InfoTitle}>{title}</CustomText>
        <CustomText style={styles.InfoSubTitle}>{subTitle}</CustomText>
      </CustomView>
    </SwipeModal>
  )
}

export default PoyInfoModal
