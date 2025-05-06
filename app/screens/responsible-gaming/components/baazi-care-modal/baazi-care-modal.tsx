import { CustomButton, CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { TextInput } from 'react-native'
import { styles } from './baazi-care-modal.style'
interface BaaziCareModalProps {
  onSubmit: FunctionType
}

export const BaaziCareModal: React.FC<BaaziCareModalProps> = observer((props: BaaziCareModalProps) => {
  const { onSubmit } = props
  const store = useStores()
  const { concernMessage, updateConcernMessage, isLoading } = store.ResponsibleGamingStore.BaaziCareStore

  return (
    <CustomView style={styles.MainContainer}>
      <CustomText style={styles.HeaderText}>Describe your concern</CustomText>
      <CustomView style={styles.InputContainer}>
        <TextInput
          style={styles.InputStyle}
          value={concernMessage}
          onChangeText={updateConcernMessage}
          maxLength={500}
          multiline={true}
          numberOfLines={10}
          placeholder={'Start typing...'}
          placeholderTextColor={colors.palette.grey5D}
          autoCorrect={false}
          autoComplete={'off'}
        />
      </CustomView>
      <CustomText style={styles.SecondaryText}>Max 500 characters</CustomText>
      <CustomButton
        title={'Submit'}
        containerStyle={styles.ButtonContainer}
        titleStyle={styles.ButtonText}
        onPress={onSubmit}
        disabledContainerStyle={styles.DisabledButton}
        disabled={concernMessage.length < 10}
        isLoading = {isLoading}
      />
    </CustomView>
  )
})
