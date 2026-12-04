import { useLanguage } from '../translations/useLanguage';
import Footer from './layout/Footer';
import Header from './layout/Header';
import Hero from './layout/Hero';
import ShowcasePlayer from './showcase/ShowcasePlayer';

interface Props {
  baseUrl: string;
}

export default function ShowcaseApp({ baseUrl }: Readonly<Props>) {
  const { lang, setLang, t } = useLanguage();

  return (
    <>
      <Header lang={lang} languageAria={t.languageAria} onChangeLang={setLang} />
      <main className="container">
        <Hero t={t} />
        <ShowcasePlayer baseUrl={baseUrl} t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
