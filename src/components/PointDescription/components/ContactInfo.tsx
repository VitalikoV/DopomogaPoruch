import styles from '../PointDescription.module.scss'
import cn from 'classnames'
import { ReactComponent as LocationIcon } from '../../../assets/icons/ic_location.svg'
import { ReactComponent as PhoneIcon } from '../../../assets/icons/ic_phone.svg'
import { ReactComponent as SiteIcon } from '../../../assets/icons/ic_site.svg'
import { formatPhone } from '../../../utils/formatter'
import { Point } from '../../../types'

interface ContactInfoProps {
  point: Point
}

export const ContactInfo = ({ point }: ContactInfoProps) => {
  return (
    <>
      <div className={styles.line} />
      <div className={styles.subtitle}>Адреса:</div>
      <div className={styles.subsection}>
        <LocationIcon className={styles.icon} />
        <span className={styles.text}>
          {point.formatted_address && point.formatted_address !== ''
            ? point.formatted_address
            : '(Точна адреса відсутня)'}
        </span>
      </div>

      <div className={styles.line} />
      <div className={styles.subtitle}>Телефон:</div>
      <div className={styles.subsection}>
        <PhoneIcon className={styles.icon} />
        <span className={styles.text}>{formatPhone(point.number)}</span>
      </div>

      {point.website && point.website !== '' && (
        <>
          <div className={cn(styles.subtitle, styles.margin)}>Сайт: </div>
          <div className={styles.subsection}>
            <SiteIcon className={styles.icon} />
            <a href={point.website} className={styles.text}>
              {point.website}
            </a>
          </div>
        </>
      )}
    </>
  )
}
