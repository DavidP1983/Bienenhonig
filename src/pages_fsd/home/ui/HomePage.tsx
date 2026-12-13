import { About } from '@/widgets/About';
import { Carousel } from '@/widgets/Carousel';
import { Hero } from '@/widgets/Hero';

import styles from './Home.module.scss';

export const HomePage = () => {
  return (
    <>
      <section
        className={styles.about}
        aria-labelledby="home-page-title">
        <div className="container">
          <Hero />
          <About />
        </div>
      </section>
      <Carousel />
    </>
  );
};
