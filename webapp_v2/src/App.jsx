import { useEffect } from 'react'
import Router from './Router'
import { useConnectionsMetadataStore } from '@/stores/useConnectionsMetadataStore'

function App() {
  useEffect(() => {
    useConnectionsMetadataStore.getState().load()
  }, [])
  return <Router />
}

export default App
