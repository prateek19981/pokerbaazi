import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { SwipeModal } from '@components'
import { styles } from './alert.style'
import { AlertProps } from './alert.props'
import InfoIcon from '../../assets/alert-info-icon.svg'

export const Alert: React.FunctionComponent<AlertProps> = (props) => {
  const { isVisible, onBackdropPress = () => {}, onModalHide = () => {}, title, message, note, onPress } = props
  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={onBackdropPress}
      slideDirection={'top'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <View style={styles.Container} >
        <View style={styles.AlertIconContainer}>
          <InfoIcon height={76} width={76} />
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <Text style={styles.TitleText}>{title}</Text>
            <Text style={styles.InfoText}>{message}</Text>
            {note && <Text style={styles.NoteText}>{note}</Text>}
            <TouchableOpacity onPress={onPress} style={styles.ButtonContainer}>
              <Text style={styles.ButtonText}>OKAY</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}
