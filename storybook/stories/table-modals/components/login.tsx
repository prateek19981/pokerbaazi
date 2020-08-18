import * as React from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { Text, View } from 'react-native'
import { Button } from 'react-native-elements'
import { styles } from '../table-modals.styles'

export const Login: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  return (
    <View style={styles.Container}>
      <Text style={styles.StoryDescription}>This story is to test game table modals. Please login to continue.</Text>
      <Button
        style={styles.LoginButton}
        titleStyle={styles.LoginTitle}
        buttonStyle={styles.LoginButtonContainer}
        title="Login"
        loading={store.isLoading}
        onPress={() => navigation.navigate('Authentication')}
      />
    </View>
  )
})
