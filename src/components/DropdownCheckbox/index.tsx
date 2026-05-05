import cn from 'classnames'
import styles from './DropdownCheckbox.module.scss'
import { Label } from '../../types'
import { useEffect, useRef, useState } from 'react'
import { useOnClickOutside } from '../../hooks/useOnClickOutside'
import { ReactComponent as ArrowUpIcon } from '../../assets/icons/ic_arrow_up.svg'
import { ReactComponent as ArrowDownIcon } from '../../assets/icons/ic_arrow_down.svg'
import { DropdownItem } from './components/DropdownItem'
import { DropdownActions } from './components/DropdownActions'

type DropdownCheckboxProps = {
  title: string
  initialValues: number[]
  options: Label[]
  IconComponent?: React.ElementType
  onClear: () => void
  onSubmit: (selected: number[]) => void
}

const DropdownCheckbox = ({
  initialValues,
  IconComponent,
  title,
  options,
  onClear,
  onSubmit,
}: DropdownCheckboxProps) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [selected, setSelected] = useState<number[]>(initialValues)

  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  useOnClickOutside(isExpanded, listRef, (e: Event) => {
    if (!buttonRef.current?.contains(e.target as Node)) {
      setIsExpanded(false)
      setSelected(initialValues)
    }
  })

  useEffect(() => {
    setSelected(initialValues)
  }, [initialValues])

  const handleButtonClick = () => {
    if (isExpanded) {
      setSelected(initialValues)
    }
    setIsExpanded((current) => !current)
  }

  const handleItemToggle = (id: number) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((num) => num !== id) : [...current, id]
    )
  }

  const handleClear = () => {
    onClear()
    setSelected([])
    setIsExpanded(false)
  }

  const handleSubmit = () => {
    setIsExpanded(false)
    onSubmit(selected)
  }

  return (
    <div className={styles.dropdown}>
      <button
        ref={buttonRef}
        className={cn(styles.button, { [styles.active]: isExpanded || selected.length })}
        onClick={handleButtonClick}
      >
        {IconComponent && <IconComponent className={styles.icon} />}
        <span className={styles.text}>{title}</span>
        {isExpanded ? (
          <ArrowUpIcon className={styles.icon} />
        ) : (
          <ArrowDownIcon className={styles.icon} />
        )}
      </button>
      <ul ref={listRef} className={isExpanded ? cn(styles.list, styles.box) : styles.disabled}>
        <div className={styles.wrapper}>
          {options.map((option) => (
            <DropdownItem
              key={option.id}
              option={option}
              isSelected={selected.includes(option.id)}
              onClick={() => handleItemToggle(option.id)}
            />
          ))}
        </div>
        <DropdownActions onClear={handleClear} onSubmit={handleSubmit} />
      </ul>
    </div>
  )
}

export default DropdownCheckbox
