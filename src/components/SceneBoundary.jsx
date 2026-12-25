import { Component } from 'react'

// If WebGL crashes at runtime (context lost, driver bug), show the 2D fallback instead of a blank page.
export default class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('3D scene failed, showing 2D fallback:', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
