import styles from '../PointDescription.module.scss'
import { week } from '../../../content/week'
import { Point } from '../../../types'
import TimeBlock from '../../TimeBlock'

interface TimetableProps {
  point: Point
  isExpanded: boolean
  onToggle: () => void
}

export const Timetable = ({ point, isExpanded, onToggle }: TimetableProps) => {
  const timetableRows = isExpanded
    ? week.map((day) => {
        const hours = point.business_hours.filter((interval) => interval.weekday === day.id)
        let intervals: React.ReactNode = <div>-</div>
        if (hours.length > 0) {
          intervals = hours.map((gap, i) => (
            <div key={i}>{gap.open_hours.slice(0, 5) + '-' + gap.close_hours.slice(0, 5)}</div>
          ))
        }
        return (
          <div className={styles.timetable} key={day.id}>
            <div className={styles.day}>{day.name}</div>
            <div className={styles.interval}>{intervals}</div>
          </div>
        )
      })
    : null

  return (
    <>
      <TimeBlock
        isOpen={point.is_open}
        isExpanded={isExpanded}
        nextState={point.next_state}
        onClick={onToggle}
      />
      {timetableRows}
    </>
  )
}
