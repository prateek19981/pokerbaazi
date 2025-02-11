import React, { ReactNode } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { styles } from './error-boundary.styles'
import { translate } from '@translate'
import CodePush from 'react-native-code-push'
import { Logger } from '@services'
import { CustomImage } from '@components'
import { getImage } from '@assets'
interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    //let the error to propagate to crashlytics handlers
    setTimeout(() => {
      throw error
    }, 500)
  }
  restartApp = () => {
    //restart app
    try {
      CodePush.restartApp()
    } catch (e) {
      Logger.error(`Error in ErrorBoundary : "Restarting App" ${e}`, e)
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.MainContainer}>
          <View style={styles.DescriptionContainer}>
            <Text style={styles.Header}>{translate('crash.header')}</Text>
            <CustomImage source={getImage('modal_error_try_again')} style={styles.Image} resizeMode={'contain'} />
            <Text style={styles.DescriptionHeader}>{translate('crash.descriptionHeader')}</Text>
            <Text style={styles.DescriptionMessage}>{translate('crash.descriptionMessage')}</Text>
            <TouchableOpacity
              style={styles.RestartButton}
              onPress={() => {
                this.restartApp()
              }}
            >
              <Text style={styles.RestartButtonText}>Restart</Text>
            </TouchableOpacity>
          </View>
        </View>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
