import styles from './HomePage.module.scss'
import cn from 'classnames'

import Button from '../../components/UI/Button'
import Footer from '../../components/Footer'
import MainBlock from '../../components/MainBlock'
import Title from '../../components/Title'
import Label from '../../components/UI/Label'
import DescriptionCard from '../../components/DescriptionCard'

// Image imports
import mapImage from '../../assets/images/map.jpg'
import heartImage from '../../assets/images/heart.svg'

// Icon imports
import infoIcon from '../../assets/images/card_help.svg'
import accountIcon from '../../assets/images/card_account.svg'
import locationIcon from '../../assets/images/card_location.svg'
import availableIcon from '../../assets/images/card_available.svg'

import { labels } from '../../content/labels'
import { Link } from 'react-router-dom'

const DescriptionItem = ({ src, alt, title, description }: { src: string; alt?: string; title: string; description: string }) => (
  <DescriptionCard
    src={src}
    alt={alt}
    title={title}
    description={description}
  />
);

const HomePage = () => {
  const descriptionItems = [
    {
      src: locationIcon,
      alt: 'Пошук допомоги поблизу',
      title: 'Пошук допомоги поблизу',
      description: 'Можливо вам потрібна допомога у вашому місті? Найближчі волонтерські центри легко знайти на карті',
    },
    {
      src: availableIcon,
      alt: 'Доступність',
      title: 'Негайна допомога без очікування',
      description: 'Хочеш уникнути довгих черг? Ти можеш записатися онлайн або зателефонувати',
    },
    {
      src: infoIcon,
      alt: 'Актуальність',
      title: 'Актуальність',
      description: 'Ми надаємо up-to-time розклад роботи та контактну інформацію',
    },
    {
      src: accountIcon,
      alt: 'Легкодоступність',
      title: 'Легкодоступність',
      description: 'Уся інформація про ваші записи зберігається в особистому кабінеті',
    },
  ];

  const renderDescriptionCards = () => (
    descriptionItems.map((item, i) => (
      <DescriptionItem
        key={i}
        src={item.src}
        alt={item.alt}
        title={item.title}
        description={item.description}
      />
    ))
  );

  const renderOptionButtons = () => (
    labels
      .filter((_, index) => index % 2 === 1)
      .map(option => (
        <Link key={option.id} to='/map' state={{ label: option.id }}>
          <Label IconComponent={option.icon} text={option.name} size='lg' theme='white' />
        </Link>
      ))
  );

  return (
    <>
      <section className={styles.main}>
        <div className='container'>
          <img className={styles.places} src={mapImage} alt='Мапа волонтерських організацій' />
          <MainBlock />
        </div>
      </section>

      <section className={styles.description}>
        <div className='container'>
          <Title
            text='Як наш сервіс може вам допомогти в скрутну хвилину?'
            subtitle='Наш сервіс надає низку безплатних послуг, які спрощують, та автоматизують спілкування між волонтерами, та людьми, які потребують допомоги'
            theme='dark'
            line={true}
          />
          <div className={styles.cards}>{renderDescriptionCards()}</div>
        </div>
      </section>

      <section className={styles.help} style={{ backgroundImage: `url(${mapImage})` }}>
        <div className='container'>
          <Title text='Чого ви зараз потребуєте?' theme='light' />
          <div className={styles.buttons}>{renderOptionButtons()}</div>
        </div>
      </section>

      <section className={styles.tips}>
        <div className={cn('container', styles.center)}>
          <img src={heartImage} alt='Cерце' />
          <Title text='Тримаємося разом' theme='dark' />
          <div className={styles.wrapper}>
            <Button color='yellow' size='lg' href={window.__env__?.ADMIN_APP_URL || 'https://admin.example.com'}>
              Додати місце
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;
