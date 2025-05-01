import React from 'react'
import { CustomFastText, CustomImage, CustomView, Icon } from '@components'
import { styles } from './registration-modal.styles'
import { colors } from '@theme'
import { getImage } from '@assets'
import { convertNumberToCommasKLC } from '@services'

interface RegistrationMessageProps {
  message: string
  joinMessage: string
  buyIn: number
  discountedBuyin: number
}

export const RegistrationMessage = (props: RegistrationMessageProps) => {
  const { message, joinMessage, discountedBuyin, buyIn } = props
  return (
    <>
      <CustomView style={styles.MessageContainer}>
        <CustomView style={styles.MessageInnerContainer}>
          <Icon name="info-icon-big" size={12} color={colors.palette.orangeB01} />
          <CustomFastText style={styles.MessageText}>{message}</CustomFastText>
        </CustomView>
        <CustomView style={styles.MessageSeparator} />
        <CustomView style={styles.MessagePriceContainer}>
          <CustomFastText style={styles.MessagePriceLabel}>Buy-in</CustomFastText>
          <CustomView style={styles.DiscountPriceContainer}>
            <CustomImage source={getImage('aic_member_icon')} style={styles.MemberIcon} resizeMode={'contain'} />
            {discountedBuyin === buyIn
              ? <CustomFastText style={styles.InfoAmount}>₹{convertNumberToCommasKLC(buyIn || 0, false, true, true)}</CustomFastText> :
              <>
                <CustomFastText style={styles.InfoAmount}>₹{convertNumberToCommasKLC(discountedBuyin || 0, false, true, true)}</CustomFastText>
                <CustomFastText style={styles.originalAmount}>{`₹${convertNumberToCommasKLC(buyIn, true, false, true)}`} </CustomFastText>
              </>
            }
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={styles.UpdateMessageContainer}>
        <CustomFastText style={styles.UpdateMessageText}>{`${joinMessage} ₹${convertNumberToCommasKLC(buyIn, true, false, true)}`}</CustomFastText>
      </CustomView>
    </>
  )
}
