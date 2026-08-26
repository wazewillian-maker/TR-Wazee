import { useEffect, useState } from 'react'
import {
  ArrowRight, Box, Building2, Check, ChevronRight, Clock3, Headphones,
  MapPin, Menu, MessageCircle, PackageCheck, Route, ShieldCheck, Truck,
  X, Zap,
} from 'lucide-react'
import './App.css'

const whatsappMessage = 'Olá! Encontrei a TR Wazee pelo site e gostaria de solicitar um orçamento para um transporte.'
const whatsappUrl = `https://wa.me/5548999371813?text=${encodeURIComponent(whatsappMessage)}`

const navItems = [
  ['Início', 'inicio'], ['Serviços', 'servicos'], ['Sobre', 'sobre'],
  ['Como funciona', 'como-funciona'], ['Área de atendimento', 'atendimento'], ['Contato', 'contato'],
]

const services = [
  { icon: Truck, title: 'Fretes', text: 'Transporte rápido e seguro para mercadorias, móveis, equipamentos e diversos tipos de carga.' },
  { icon: Box, title: 'Mudanças', text: 'Mudanças residenciais e comerciais com cuidado do início ao fim do transporte.' },
  { icon: PackageCheck, title: 'Coletas e entregas', text: 'Buscamos sua mercadoria no local combinado e realizamos a entrega no destino.' },
  { icon: MapPin, title: 'Transporte regional', text: 'Atendimento em Bombinhas e diversas cidades de Santa Catarina.' },
  { icon: Route, title: 'Transporte interestadual', text: 'Também realizamos transportes para outros estados mediante orçamento.' },
  { icon: Building2, title: 'Transporte para empresas', text: 'Soluções para empresas que precisam de transporte, distribuição ou entregas recorrentes.' },
]

const steps = [
  ['01', 'Fale com a gente', 'Entre em contato pelo WhatsApp.'],
  ['02', 'Envie as informações', 'Informe origem, destino e o que precisa transportar.'],
  ['03', 'Receba seu orçamento', 'Analisamos o serviço e enviamos o valor.'],
  ['04', 'Transporte realizado', 'Buscamos sua carga e realizamos o transporte até o destino.'],
]

const cities = ['Bombinhas', 'Bombas', 'Porto Belo', 'Itapema', 'Balneário Camboriú', 'Tijucas', 'Florianópolis', 'Outras cidades de SC', 'Outros estados sob consulta']

function Logo({ footer = false }) {
  return <a href="#inicio" className={`logo ${footer ? 'logo--footer' : ''}`} aria-label="TR Wazee - início"><img src="/logo.png.png" alt="TR Wazee" /></a>
}

function WhatsAppLink({ children, className = 'btn btn--primary', label }) {
  return <a href={whatsappUrl} target="_blank" rel="noreferrer" className={className} aria-label={label}>{children}</a>
}

function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])
  return <header className="header">
    <div className="container header__inner">
      <Logo />
      <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Navegação principal">
        {navItems.map(([name, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{name}</a>)}
        <WhatsAppLink className="btn btn--primary nav__mobile-cta">Pedir orçamento <ArrowRight size={17} /></WhatsAppLink>
      </nav>
      <WhatsAppLink className="btn btn--primary header__cta">Pedir orçamento <ArrowRight size={17} /></WhatsAppLink>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function Hero() {
  return <section className="hero" id="inicio">
    <div className="hero__glow" />
    <div className="container hero__grid">
      <div className="hero__content reveal">
        <div className="eyebrow"><span /> Fretes • Mudanças • Transportes</div>
        <h1>Seu transporte, do ponto A ao ponto B, <em>com segurança.</em></h1>
        <p className="hero__lead">Fretes e mudanças com atendimento rápido, cuidado com sua carga e transporte para Bombinhas, região e outros estados.</p>
        <div className="hero__actions">
          <WhatsAppLink>Solicitar orçamento <ArrowRight size={19} /></WhatsAppLink>
          <a href="#servicos" className="btn btn--outline">Conhecer serviços <ChevronRight size={19} /></a>
        </div>
      </div>
      <div className="transport-visual reveal" aria-label="Ilustração de transporte rodoviário">
        <div className="route-line"><MapPin size={22} /><span /><span /><span /></div>
        <div className="truck-card">
          <div className="truck-card__top"><span>TR WAZEE</span><small>EM MOVIMENTO</small></div>
          <Truck className="truck-icon" strokeWidth={1.35} />
          <div className="truck-card__route"><span>BOMBINHAS • SC</span><ArrowRight size={16}/><span>SEU DESTINO</span></div>
        </div>
        <div className="speed-lines"><i/><i/><i/></div>
      </div>
    </div>
    <div className="container trust-strip">
      <div><Zap/><span><strong>Atendimento</strong> rápido</span></div>
      <div><ShieldCheck/><span><strong>Cuidado</strong> com sua carga</span></div>
      <div><Route/><span><strong>Fretes</strong> locais e interestaduais</span></div>
    </div>
  </section>
}

function Services() {
  return <section className="section services" id="servicos"><div className="container">
    <div className="section-heading reveal"><span className="section-kicker">Nossos serviços</span><h2>Soluções para transportar<br/><em>o que você precisa</em></h2><p>Da entrega rápida à mudança completa, a TR Wazee está pronta para levar sua carga com segurança e responsabilidade.</p></div>
    <div className="services-grid">{services.map(({icon: Icon, title, text}, i) => <article className="service-card reveal" key={title}><span className="service-card__num">0{i+1}</span><div className="icon-box"><Icon /></div><h3>{title}</h3><p>{text}</p><WhatsAppLink className="text-link" label={`Pedir orçamento para ${title}`}>Solicitar orçamento <ArrowRight size={16}/></WhatsAppLink></article>)}</div>
  </div></section>
}

function About() {
  const items = ['Atendimento direto', 'Compromisso com prazos', 'Cuidado com a carga', 'Orçamento rápido', 'Transporte profissional']
  return <section className="section about" id="sobre"><div className="container about__grid">
    <div className="about__visual reveal"><div className="about__frame"><span className="vertical-text">CUIDADO EM CADA KM</span><div className="about__shield"><ShieldCheck/><strong>Da coleta<br/>à entrega</strong><small>Compromisso em todo o caminho</small></div><div className="road"><span/><span/><span/></div></div></div>
    <div className="about__content reveal"><span className="section-kicker">Sobre a TR Wazee</span><h2>Transporte feito com <em>responsabilidade</em></h2><p>Na TR Wazee, cada transporte é tratado com atenção e compromisso. Nosso objetivo é oferecer um serviço confiável, com comunicação direta e cuidado com cada carga desde a coleta até a entrega.</p><ul>{items.map(item => <li key={item}><Check size={17}/>{item}</li>)}</ul><WhatsAppLink>Falar com a TR Wazee <ArrowRight size={18}/></WhatsAppLink></div>
  </div></section>
}

function HowItWorks() {
  return <section className="section process" id="como-funciona"><div className="container"><div className="section-heading section-heading--center reveal"><span className="section-kicker">Sem complicação</span><h2>Pedir um frete <em>é simples</em></h2><p>Quatro passos para colocar seu transporte em movimento.</p></div><div className="steps">{steps.map(([num,title,text], i) => <article className="step reveal" key={num}><div className="step__num">{num}</div><div className="step__line"/><h3>{title}</h3><p>{text}</p>{i < 3 && <ArrowRight className="step__arrow"/>}</article>)}</div></div></section>
}

function ServiceArea() {
  return <section className="section area" id="atendimento"><div className="container area__grid">
    <div className="area__content reveal"><span className="section-kicker">Área de atendimento</span><h2>Saindo de Bombinhas para <em>onde você precisar.</em></h2><p>Atendemos Bombinhas, região, diversas cidades de Santa Catarina e outros estados mediante consulta.</p><div className="city-list">{cities.map(city => <span key={city}><MapPin size={15}/>{city}</span>)}</div><p className="area__note">Precisa transportar para outra cidade ou estado? Fale conosco e consulte disponibilidade.</p><WhatsAppLink>Consultar minha rota <Route size={18}/></WhatsAppLink></div>
    <div className="map-visual reveal"><div className="map-grid"/><div className="map-pin map-pin--a"><span>BOMBINHAS</span><MapPin/></div><div className="map-pin map-pin--b"><MapPin/><span>SEU DESTINO</span></div><svg viewBox="0 0 500 420" aria-hidden="true"><path d="M100 310 C160 210, 270 330, 390 105"/><path className="route-dash" d="M100 310 C160 210, 270 330, 390 105"/></svg><div className="map-status"><Truck/><span><strong>Coletamos aqui</strong>Entregamos onde precisar</span></div></div>
  </div></section>
}

function Benefits() {
  const data = [[Clock3,'Atendimento rápido','Resposta e orçamento sem complicação.'],[Headphones,'Comunicação direta','Você fala diretamente com quem vai cuidar do seu transporte.'],[ShieldCheck,'Segurança','Cuidado com sua carga durante todo o trajeto.'],[Zap,'Flexibilidade','Atendimento para diferentes tipos de fretes, mudanças e transportes.']]
  return <section className="section benefits"><div className="container"><div className="section-heading reveal"><span className="section-kicker">Nosso jeito de trabalhar</span><h2>Por que escolher a <em>TR Wazee?</em></h2></div><div className="benefits-grid">{data.map(([Icon,title,text], i)=><article className="benefit reveal" key={title}><span>0{i+1}</span><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
}

function FinalCTA() {
  return <section className="section cta-section"><div className="container"><div className="cta-panel reveal"><div className="cta-panel__lines"/><span className="section-kicker">Orçamento rápido pelo WhatsApp</span><h2>Tem algo para <em>transportar?</em></h2><p>Conte para a gente de onde sai, para onde vai e o que precisa levar. Solicite seu orçamento agora.</p><WhatsAppLink className="btn btn--light"><MessageCircle/> Chamar no WhatsApp <ArrowRight/></WhatsAppLink></div></div></section>
}

function Contact() {
  return <section className="section contact" id="contato"><div className="container contact__grid"><div className="reveal"><span className="section-kicker">Entre em contato</span><h2>Vamos fazer seu <em>orçamento?</em></h2><p>Envie os detalhes do transporte e fale diretamente com a nossa equipe.</p></div><div className="contact__card reveal"><div><MessageCircle/><span><small>WhatsApp</small><strong>(48) 99937-1813</strong></span></div><div><MapPin/><span><small>Atendimento</small><strong>Bombinhas - SC e região</strong></span></div><div><Truck/><span><small>Serviços</small><strong>Fretes • Mudanças • Transportes</strong></span></div><WhatsAppLink>Solicitar orçamento <ArrowRight size={18}/></WhatsAppLink></div></div></section>
}

function Footer() {
  return <footer className="footer"><div className="container footer__top"><div><Logo footer/><p>Fretes • Mudanças • Transportes</p></div><div><h4>Navegação</h4>{navItems.slice(0,5).map(([name,id])=><a href={`#${id}`} key={id}>{name}</a>)}</div><div><h4>Fale com a gente</h4><a href={whatsappUrl} target="_blank" rel="noreferrer">(48) 99937-1813</a><p>Bombinhas - SC e região</p></div></div><div className="container footer__bottom"><span>© 2026 TR Wazee. Todos os direitos reservados.</span><span>Desenvolvido pela Next Dev</span></div></footer>
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) } }), { threshold: .12 })
    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return <><Header/><main><Hero/><Services/><About/><HowItWorks/><ServiceArea/><Benefits/><FinalCTA/><Contact/></main><Footer/><WhatsAppLink className="whatsapp-float" label="Chamar a TR Wazee no WhatsApp"><MessageCircle/><span>Orçamento</span></WhatsAppLink></>
}

export default App
