import React from 'react'
import { Text } from 'react-native'

type ErrorBoundaryState = {
  hasError: boolean
}

export class ErrorBoundary extends React.Component<{}, ErrorBoundaryState> {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(/* error */) {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    this.setState(ErrorBoundary.getDerivedStateFromError(error))
  }

  render() {
    if (this.state.hasError) {
      return <Text>Something went wrong. Sorry.</Text>
    }

    return this.props.children
  }
}
