import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export default function Loading() {
  return <Skeleton count={5}
    baseColor="#E0E0E0"
    highlightColor="#F5F5F5" />
}