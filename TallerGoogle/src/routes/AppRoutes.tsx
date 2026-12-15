import { Route, Routes } from 'react-router-dom'
import { ConferenceDetail } from '../components/conferences/ConferenceDetail/ConferenceDetail'
import { ConferenceList } from '../components/conferences/ConferenceList/ConferenceList'
import { Conclusions } from '../components/conclusions/Conclusions'
import { Home } from '../components/home/Home/Home'
import { MainLayout } from '../components/layout/MainLayout/MainLayout'
import { MultimediaGallery } from '../components/multimedia/MultimediaGallery/MultimediaGallery'
import { References } from '../components/references/References'
import { NotFound } from '../components/shared/NotFound/NotFound'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="conferencias">
          <Route index element={<ConferenceList />} />
          <Route path=":slug" element={<ConferenceDetail />} />
        </Route>
        <Route path="multimedia" element={<MultimediaGallery />} />
        <Route path="conclusiones" element={<Conclusions />} />
        <Route path="referencias" element={<References />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
