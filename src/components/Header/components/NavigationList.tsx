import { Fragment } from 'react'
import { NavLink } from 'react-router-dom'
import styles from '../Header.module.scss'

type NavLink = {
  text: string
  path: string
}

interface NavigationListProps {
  links: NavLink[]
  onLinkClick: () => void
}

export const NavigationList = ({ links, onLinkClick }: NavigationListProps) => {
  return (
    <>
      {links.map((link, index) => (
        <li key={index} className={styles.link}>
          <NavLink
            to={link.path}
            onClick={onLinkClick}
            className={({ isActive }) => (isActive ? styles.active : '')}
          >
            {link.text}
          </NavLink>
        </li>
      ))}
    </>
  )
}
