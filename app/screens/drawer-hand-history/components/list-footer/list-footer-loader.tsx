import { ActivityIndicator } from 'react-native'
import { styles } from './list-footer-loader.styles'

export const ListFooterComponent = ({ isLoadingMore, indicatorColor }) => {
  if (isLoadingMore) {
    return (
      <ActivityIndicator
        style={styles.Container}
        hidesWhenStopped={true}
        color={indicatorColor}
        size='large'
      />
    )
  }
  return null
}
