import { useLocation } from 'react-router-dom'
import { IncidentNote } from '../components/visuals/IncidentNote'

export default function NotFound() {
  const { pathname } = useLocation()

  return <IncidentNote path={pathname} />
}
