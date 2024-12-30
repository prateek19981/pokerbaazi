import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './pt-all-tickets-modal.styles.ts'
import { getImage } from '@assets'

interface IPtInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  tickets: Array<{
    type: string
    value: number
    tournamentName: string
  }>
}

export const PtAllTicketsModal: React.FunctionComponent<IPtInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, tickets = [] } = props

  return (
    <SwipeModal
      tag={'PtInfoModal'}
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
        <CustomView style={styles.InfoHeaderRow}>
          <CustomImage style={styles.InfoIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{'All Tickets'}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          {tickets?.map((ticket) => (<CustomView key={ticket.tournamentName} style={styles.InfoDetailsRow}>
            <CustomImage style={styles.CoinsIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
            <CustomView style={styles.Flex1}>
              <CustomText style={styles.InfoDetailsTitle}>{ticket.tournamentName}</CustomText>
            </CustomView>
          </CustomView>))}
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}
