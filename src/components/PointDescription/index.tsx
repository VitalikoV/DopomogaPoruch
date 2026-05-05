import styles from './PointDescription.module.scss'
import { Point } from '../../types'
import { ReactComponent as ArrowIcon } from '../../assets/icons/ic_arrow.svg'
import { getPointById } from '../../lib/requests'
import { MouseEventHandler, useEffect, useState } from 'react'
import { PointLoadingState, PointErrorState } from './components/PointStates'
import { Timetable } from './components/Timetable'
import { HelpCategories } from './components/HelpCategories'
import { ContactInfo } from './components/ContactInfo'
import { getBackgroundStyles, getImageStyle } from './utils'

type PointDescriptionProps = {
  pointId: number
  onClick: MouseEventHandler
}

const PointDescription = ({ pointId, onClick }: PointDescriptionProps) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [point, setPoint] = useState<Point | null>(null)
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPoint = async () => {
      try {
        setLoading(true)
        const data = await getPointById(pointId)
        if (data) setPoint(data)
      } catch (err) {
        console.error('Error fetching point:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPoint()
  }, [pointId])

  // Loading state
  if (isLoading) {
    return <PointLoadingState onBack={onClick} />
  }

  // Error state
  if (!point) {
    return <PointErrorState onBack={onClick} />
  }

  return (
    <div className={styles.container}>
      <div className={styles.block} style={getImageStyle(point)}>
        <div className={styles.gradient} style={getBackgroundStyles(point)}>
          <button className={styles.button} onClick={onClick}>
            <ArrowIcon className={styles.arrow} />
            <span>Назад до списку</span>
          </button>
          <h1 className={styles.title}>{point.organization_name}</h1>
        </div>
      </div>
      <div className={styles.section}>
        {point.description && (
          <>
            <div className={styles.description}>{point.description}</div>
            <div className={styles.line} />
          </>
        )}

        <Timetable
          point={point}
          isExpanded={isExpanded}
          onToggle={() => setIsExpanded((current) => !current)}
        />

        <HelpCategories point={point} />
        <ContactInfo point={point} />
      </div>
    </div>
  )
}

export default PointDescription
