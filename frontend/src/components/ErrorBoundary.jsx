import React from 'react'

class ErrorBoundary extends React.Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(err) {
    console.error(err)
  }

  render() {
    if (this.state.hasError) {
      return <p className="text-red-600 font-bold">Something went wrong</p>
    }
    return this.props.children
  }
}

export default ErrorBoundary
