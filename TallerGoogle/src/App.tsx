import { BrowserRouter } from 'react-router-dom'
import { ConferenceProvider } from './context/conferences/ConferenceProvider'
import { MultimediaProvider } from './context/multimedia/MultimediaProvider'
import { AppRoutes } from './routes/AppRoutes'

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ConferenceProvider>
        <MultimediaProvider>
          <AppRoutes />
        </MultimediaProvider>
      </ConferenceProvider>
    </BrowserRouter>
  )
}
