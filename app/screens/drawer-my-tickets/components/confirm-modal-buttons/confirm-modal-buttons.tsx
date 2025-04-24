import { observer } from 'mobx-react-lite'
import React, { useState } from 'react'
import { CustomTouchableOpacity, Icon, ModalBottomSlides } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './confirm-modal-buttons.styles'
import { ConfirmModalBodyComponent } from '../confirm-modal-body-component/confirm-modal-body-component'

interface ConfirmModalButtonsProps {
  isVisible: boolean
  onModalHide: FunctionType
  onConfirm: FunctionType
  RefundInfoComponent: React.ReactNode
  title: string
  screenId: string
}

export const ConfirmModalButtons: React.FunctionComponent<ConfirmModalButtonsProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, RefundInfoComponent, title, onConfirm } = props
  const [isLoading, setIsLoading] = useState(false)
  const customModalHide = (): void => {
    onModalHide()
  }

  const onModalClose = (): void => {
    customModalHide()
  }

  const onConfirmPress = (): void => {
    setIsLoading(true)
    onConfirm()
  }

  const renderData = [
    <ConfirmModalBodyComponent
      key={1}
      onConfirmPressButton={onConfirmPress}
      onModalHide={customModalHide}
      RefundInfoComponent={RefundInfoComponent}
      title={title}
      isLoading={isLoading}
    />
  ]

  return (
    <ModalBottomSlides
      activeSlide={0}
      isVisible={isVisible}
      onModalHide={onModalClose}
      tag={'refund-confirm-dailog'}
      renderData={renderData}
      containerStyle={styles.Container}
    >
      <CustomTouchableOpacity
        style={styles.CrossContainer}
        onPress={() => {
          customModalHide()
        }}
      >
        <Icon name={'header-cross'} size={20} color={colors.palette.black00} />
      </CustomTouchableOpacity>
    </ModalBottomSlides>
  )
})
