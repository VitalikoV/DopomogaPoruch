import './transition.scss'
import cn from 'classnames'
import styles from './Header.module.scss'

import { Link } from 'react-router-dom'
import { CSSTransition } from 'react-transition-group'
import { FaBars } from 'react-icons/fa'
import { RxCross1 } from 'react-icons/rx'

import logo from '../../assets/logo.svg'
import Modal from '../UI/Modal'
import CreateOrganizationForm from '../CreateOrganizationForm'
import { useHeaderTheme } from './hooks/useHeaderTheme'
import { useMobileMenu } from './hooks/useMobileMenu'
import { useOrganizationModal } from './hooks/useOrganizationModal'
import { NavigationList } from './components/NavigationList'

const NAVIGATION_LINKS = [
  { text: 'Головна', path: '/' },
  { text: 'Мапа допомоги', path: '/map' },
]

const Header = () => {
  const theme = useHeaderTheme()
  const { isMobile, setIsMobile, headerRef, buttonRef, closeMenu } = useMobileMenu()
  const { isModalOpen, handleOpenModal, handleCloseModal, handleCreateOrganization } =
    useOrganizationModal()

  return (
    <>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <CreateOrganizationForm onSubmit={handleCreateOrganization} onCancel={handleCloseModal} />
      </Modal>
      <CSSTransition in={theme.isLight} nodeRef={headerRef} timeout={600} classNames={'header'}>
        <header ref={headerRef} className={cn(styles.header, styles[theme.class])}>
          <nav className={styles.nav}>
            <Link to="/" className={styles.logo}>
              <img src={logo} alt="Логотип Волонтера" />
            </Link>
            <div className={isMobile ? cn(styles.mobile, styles[theme.class]) : styles.container}>
              <ul className={isMobile ? styles.listMobile : styles.list}>
                <NavigationList links={NAVIGATION_LINKS} onLinkClick={closeMenu} />
              </ul>
              <button onClick={handleOpenModal} className={styles.createButton}>
                Створити організацію
              </button>
            </div>
            <button
              ref={buttonRef}
              className={styles.buttonMenu}
              onClick={() => setIsMobile(!isMobile)}
            >
              {isMobile ? <RxCross1 size={25} /> : <FaBars size={25} />}
            </button>
          </nav>
        </header>
      </CSSTransition>
    </>
  )
}

export default Header
