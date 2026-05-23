import Hero from './components/Hero'
import Story from './components/Story'
import PhoneTicker from './components/PhoneTicker'
import CreditCards from './components/CreditCards'
import UpgradeLife from './components/UpgradeLife'
import Rewards from './components/Rewards'
import Security from './components/Security'
import Ratings from './components/Ratings'
import NotEveryoneGetsIt from './components/NotEveryoneGetsIt'
import FAQ from './components/FAQ'
import QRBadge from './components/QRBadge'

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <PhoneTicker />
      <CreditCards />
      <UpgradeLife />
      <Rewards />
      <Security />
      <Ratings />
      <NotEveryoneGetsIt />
      <FAQ />
      <QRBadge />
    </>
  )
}
