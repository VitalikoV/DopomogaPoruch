import { Point } from '../../types'
import pointImage from '../../assets/images/point.jpg'

export const getBackgroundStyles = (point: Point) => {
  return point.organization_icon && point.organization_icon !== ''
    ? {
        background:
          'linear-gradient(180deg,#000000 0%,rgba(0, 0, 0, 0) 44.79%,rgba(0, 0, 0, 0.58) 100%)',
      }
    : undefined
}

export const getImageStyle = (point: Point) => {
  return point.organization_icon && point.organization_icon !== ''
    ? {
        backgroundImage: `url(${window.__env__.API_URL}/organization/icon/${point.organization_icon})`,
      }
    : { backgroundImage: `url(${pointImage})` }
}
