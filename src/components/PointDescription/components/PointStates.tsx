import styles from '../PointDescription.module.scss'
import Spinner from '../../UI/Spinner'
import { ReactComponent as ArrowIcon } from '../../../assets/icons/ic_arrow.svg'
import { MouseEventHandler } from 'react'

interface PointLoadingStateProps {
  onBack: MouseEventHandler
}

export const PointLoadingState = ({ onBack }: PointLoadingStateProps) => {
  return (
    <div className={styles.container}>
      <button onClick={onBack}>
        <ArrowIcon className={styles.arrow} />
        <span>Назад до списку</span>
      </button>
      <Spinner />
    </div>
  )
}

interface PointErrorStateProps {
  onBack: MouseEventHandler
}

export const PointErrorState = ({ onBack }: PointErrorStateProps) => {
  return (
    <div className={styles.container}>
      <button onClick={onBack}>
        <ArrowIcon className={styles.arrow} />
        <span>Назад до списку</span>
      </button>
      <span>На жаль,сталася помилка. Повторіть запит пізніше</span>
    </div>
  )
}
