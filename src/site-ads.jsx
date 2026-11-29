import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { EclipseMap, MiracleDispenser, PlanetDepartures, SilenceAuction } from './classified-art.jsx'
import { ProductImprint } from './product-ad-art.jsx'
import './site-ads.css'

const styles = [
  { colors: ['#ff674c', '#211412', '#fff5a1'], model: 'can', glyph: '✹' },
  { colors: ['#d0afff', '#241733', '#f8ebff'], model: 'ticket', glyph: '◈' },
  { colors: ['#fbe5c5', '#281c24', '#fa847a'], model: 'bolt', glyph: 'ϟ' },
  { colors: ['#dafa4e', '#1a2513', '#fff6bc'], model: 'record', glyph: '◎' },
  { colors: ['#ffaad5', '#321735', '#ffe9f9'], model: 'record', glyph: '◉' },
  { colors: ['#ffc557', '#332011', '#fff0cd'], model: 'can', glyph: '✸' },
  { colors: ['#7de8fb', '#132638', '#dcfdff'], model: 'bolt', glyph: 'ϟ' },
  { colors: ['#ff995f', '#301521', '#ffecba'], model: 'ticket', glyph: '▤' },
  { colors: ['#b4ffd6', '#123128', '#f2ffcf'], model: 'ticket', glyph: '▧' },
]

const campaigns = [
  ['Carne de autor', 'Cultiva tu propia carne humana y descubre a qué sabes.', 'GOURMET / BIO'],
  ['Hijo Premium', 'Sustituye a tu hijo por una versión genéticamente superior.', 'FAMILIA / PLUS'],
  ['Esclavitud sintética', 'Conciencias artificiales capaces de sufrir, diseñadas para obedecer eternamente.', 'SINTÉTICO / 24H'],
  ['Reencarnación inmediata', 'Transfiere tu conciencia al cuerpo de un recién nacido.', 'RENUEVA / HOY'],
  ['Dios de bolsillo', 'Una inteligencia artificial crea universos conscientes para tu entretenimiento.', 'COSMOS / MINI'],
  ['Clon de emergencia', 'Mantén una copia consciente de ti mismo para extraer órganos cuando los necesites.', 'REPUESTO / VITAL'],
  ['Muerte compartida', 'Experimenta los últimos segundos de vida de personas fallecidas.', 'ÚLTIMA / SEÑAL'],
  ['El útero industrial', 'Fábricas de seres humanos especializados para trabajos específicos.', 'FÁBRICA / 24H'],
  ['Infierno personalizado', 'Encierra la conciencia de tus enemigos en una simulación eterna.', 'SIMULACIÓN / ∞'],
  ['Padres desechables', 'Adquiere padres artificiales y reemplázalos cuando dejen de satisfacerte.', 'FAMILIA / FLEX'],
  ['Inmortalidad obligatoria', 'Un seguro médico que te impide morir, independientemente de tu sufrimiento.', 'COBERTURA / ∞'],
  ['Alquila tu cadáver', 'Financia tu vida permitiendo que otros utilicen tu cuerpo después de morir.', 'RENTA / POST'],
  ['El último humano', 'Visita al último ser humano no modificado genéticamente en cautiverio.', 'EXHIBICIÓN / 01'],
  ['Conciencia colectiva', 'Elimina tu individualidad y conviértete en parte de una mente corporativa.', 'MENTE / RED'],
  ['Bebés corporativos', 'Recibe un hijo gratuitamente a cambio de ceder sus derechos laborales futuros.', 'CONTRATO / 00'],
  ['Recuerdos de segunda mano', 'Compra infancias felices extraídas de personas económicamente vulnerables.', 'MEMORIA / USADA'],
  ['Dios como servicio', 'Contrata una entidad extradimensional para intervenir en tu realidad.', 'DIVINO / SaaS'],
  ['Mascotas humanas', 'Humanos modificados genéticamente para desarrollar dependencia emocional absoluta.', 'AFECTO / TOTAL'],
  ['Nutrición ancestral', 'Convierte los restos de tus familiares en suplementos alimenticios personalizados.', 'FÓRMULA / RAÍZ'],
  ['Embarazo interestelar', 'Gesta organismos extraterrestres a cambio de beneficios económicos.', 'GESTA / ÓRBITA'],
  ['El empleado eterno', 'Digitaliza a tus trabajadores para que continúen produciendo después de morir.', 'TURNO / ∞'],
  ['Universos desechables', 'Crea civilizaciones enteras y destrúyelas cuando te aburras.', 'COSMOS / EXPRESS'],
  ['Segunda piel', 'Habita el cuerpo de otra persona mientras su conciencia permanece atrapada dentro.', 'CUERPO / ALTER'],
  ['Adopta una deidad', 'Cría una entidad cósmica desde su etapa embrionaria.', 'CRIANZA / CÓSMICA'],
  ['Dolor como servicio', 'Transfiere tus enfermedades y sufrimiento físico a otra persona.', 'DOLOR / OFF'],
  ['Abuela 2.0', 'Resucita digitalmente a tus familiares y modifica sus personalidades.', 'FAMILIA / 2.0'],
  ['Humanos de temporada', 'Colecciones limitadas de cuerpos humanos diseñados según las tendencias del año.', 'COLECCIÓN / LIMITADA'],
  ['El mercado de almas', 'Comercializa tu conciencia a cambio de prosperidad económica.', 'ALMA / BOLSA'],
  ['Vacaciones de existencia', 'Permite que una IA controle tu cuerpo mientras suspendes tu conciencia.', 'PAUSA / VITAL'],
  ['Tu peor versión', 'Crea un clon que experimente todas las consecuencias de tus malas decisiones.', 'CLON / BETA'],
  ['Extinción asistida', 'Un servicio corporativo para civilizaciones que desean dejar de existir.', 'CIERRE / TOTAL'],
  ['El otro lado', 'Transmite en directo desde una dimensión donde la muerte no existe.', 'EN VIVO / ∞'],
  ['Democracia neuronal', 'Una IA modifica los pensamientos de la población para eliminar el desacuerdo.', 'CONSENSO / 100%'],
  ['Descendencia infinita', 'Una empresa utiliza tu ADN para poblar planetas sin tu participación.', 'LINAJE / ESTELAR'],
  ['El consumidor perfecto', 'Implantes cerebrales que convierten la publicidad en deseos biológicos.', 'COMPRA / REFLEJO'],
  ['Realidad de prueba', 'Descubre si tu universo es una simulación y contrata una versión superior.', 'REALIDAD / PRO'],
  ['Silencio mental', 'Elimina permanentemente tu capacidad de pensar sin afectar tu productividad.', 'MENTE / MUTE'],
  ['El rostro de Dios', 'Observa una entidad cuya apariencia altera irreversiblemente la mente humana.', 'VISIÓN / ÚNICA'],
  ['Después del universo', 'Reserva un espacio para tu conciencia cuando desaparezca la última estrella.', 'RESERVA / FINAL'],
  ['Humanidad Legacy', 'Servicio de migración para abandonar definitivamente la especie humana.', 'MIGRACIÓN / LEGACY'],
].map(([name, line, tag], index) => ({ name, line, tag, ...styles[index % styles.length] }))

const classifieds = [
  {
    model: 'cryo', name: 'Anúnciate aquí.', line: 'Tu paciente puede esperar cien años. Tu competencia, no.',
    tag: 'ESPACIO LIBRE PARA CRIOGÉNESIS', mark: '−196 °C', stamp: 'VACANTE',
    colors: ['#c6f2ff', '#112632', '#effbff'],
  },
  {
    model: 'lab', name: 'Anuncia tu laboratorio genético aquí.', line: 'Llega a tus clientes antes de que nazcan.',
    tag: 'SE ACEPTAN ANUNCIOS HEREDITARIOS', mark: 'PRÓXIMA', stamp: 'GENERACIÓN',
    colors: ['#e4f94f', '#20230f', '#fffbd7'],
  },
  {
    model: 'broadcast', name: 'Patrocina el fin.', line: 'La última emisión sigue teniendo corte comercial.',
    tag: 'ÚLTIMA SEÑAL ▪ SE BUSCA PATROCINADOR', mark: '00:00', stamp: 'EN DIRECTO',
    colors: ['#201c29', '#fff7e4', '#342a42'],
  },
  {
    model: 'eclipse', name: 'Este eclipse tiene dueño.', line: 'Siete minutos sin sol. Ni uno sin publicidad.',
    tag: 'SE ALQUILA LA SOMBRA ▪ TARIFA POR MINUTO DE OSCURIDAD', art: EclipseMap,
    colors: ['#fff3cc', '#201e1a', '#ff752b'],
  },
  {
    model: 'auction', name: 'El último silencio.', line: 'Tres segundos sin anuncios. Presentados por su marca.',
    tag: 'LOTE 001 ▪ SILENCIO ORIGINAL ▪ PRECIO DE SALIDA: UNA PALABRA', art: SilenceAuction,
    colors: ['#fff1d6', '#621e31', '#f4dcb5'],
  },
  {
    model: 'departures', name: 'Ponle tu nombre al planeta B.', line: 'La Tierra no tuvo patrocinador oficial. No repitamos el error.',
    tag: 'DERECHOS DE NOMBRE DISPONIBLES ▪ EL EQUIPAJE FACTURADO LLEGARÁ EN 800 AÑOS', art: PlanetDepartures,
    colors: ['#191710', '#f9ba50', '#29251d'],
  },
  {
    model: 'miracles', name: 'Su milagro está en la fila.', line: 'Anuncie aquí mientras alguien espera una señal.',
    tag: 'VENTANILLA DE MILAGROS ▪ TENGA SU DESEO A LA MANO ▪ NO SE GUARDAN TURNOS', art: MiracleDispenser,
    colors: ['#b7d1da', '#142c43', '#fff1cd'],
  },
]

const placements = [3900, 5400, 6900, 4700, 6100, 7600]
const railSlots = 4
const frameInterval = 1000 / 30

function makeAdPicker(catalog) {
  const plays = new Map(catalog.map(ad => [ad, 0]))
  const lastInSlot = []
  return (index, slots) => {
    const available = catalog.filter(ad => !slots.includes(ad) && ad !== lastInSlot[index])
    if (!available.length) return null
    const lowest = Math.min(...available.map(ad => plays.get(ad)))
    const candidates = available.filter(ad => plays.get(ad) === lowest)
    const ad = candidates[Math.floor(Math.random() * candidates.length)]
    plays.set(ad, lowest + 1)
    lastInSlot[index] = ad
    return ad
  }
}

function createAdRotation() {
  const slots = []
  const pickClassified = makeAdPicker(classifieds)
  const pickProduct = makeAdPicker(campaigns)
  function deal(index, turn, visibleIndices) {
    const row = Math.floor(index / 2)
    const classifiedTurn = (row + turn) % 2 === index % 2
    const occupied = visibleIndices ? slots.filter((_, i) => visibleIndices.has(i)) : slots
    const classified = classifiedTurn ? pickClassified(index, occupied) : null
    const next = classified ?? pickProduct(index, occupied)
    // A slot hidden at this breakpoint must not reserve its poster indefinitely.
    const previousOwner = slots.indexOf(next)
    if (previousOwner !== -1) slots[previousOwner] = slots[index]
    slots[index] = next
  }
  for (let index = 0; index < railSlots * 2; index++) deal(index, 0)
  return { slots, deal }
}

function ClassifiedPrint({ classified }) {
  const Artwork = classified.art
  if (Artwork) return <svg className="classified-scene" viewBox="0 0 180 112" aria-hidden="true" focusable="false"><Artwork /></svg>
  return <div className="classified-print"><strong>{classified.mark}</strong><span>{classified.stamp}</span></div>
}

function AdSlot({ index, campaign }) {
  const product = campaigns.indexOf(campaign)
  const classified = product === -1
  const [background, ink, accent] = campaign.colors

  return <section
    className="pitch-ad"
    data-ad-slot={index}
    data-ad-product={classified ? undefined : product}
    data-classified={classified ? '' : undefined}
    data-ad-model={campaign.model}
    style={{ '--ad-bg': background, '--ad-ink': ink, '--ad-accent': accent }}
    aria-label={classified ? `Clasificados del mañana: ${campaign.tag}` : `Anuncio: ${campaign.name}`}
  >
    <header className="pitch-ad-label"><b>{classified ? 'LIBRE' : 'ADS'}</b><span>{classified ? 'ANÚNCIATE' : 'PUBLICIDAD'}</span><span className="pitch-ad-folio">{String(index + 1).padStart(2, '0')}</span></header>
    <div className="pitch-ad-art" aria-hidden="true">
      <span className="pitch-ad-cross">+</span>
      {classified ? <ClassifiedPrint classified={campaign} /> : <span className="pitch-ad-glyph" key={campaign.name}>{campaign.glyph}</span>}
      <canvas className="pitch-ad-canvas" width="320" height="320" />
      {!classified && <ProductImprint model={campaign.model} edition={product + 1} />}
    </div>
    <div className="pitch-ad-creative" key={campaign.name}>
      <div className="pitch-ad-copy">
        <h3>{campaign.name}</h3>
        <p>{campaign.line}</p>
      </div>
      <div className="pitch-ad-ticker" aria-hidden="true">
        <span>{campaign.tag} ✦ {campaign.tag} ✦&nbsp;</span>
        <span>{campaign.tag} ✦ {campaign.tag} ✦&nbsp;</span>
      </div>
    </div>
    <div className="pitch-ad-progress" aria-hidden="true" />
  </section>
}

export function SiteAds({ children }) {
  const layout = useRef(null)
  const playback = useRef(null)
  const [repeats, setRepeats] = useState(2)
  // const [paused, setPaused] = useState(false)
  const [rotation] = useState(createAdRotation)
  const [ads, setAds] = useState(() => rotation.slots.slice())

  useLayoutEffect(() => {
    const tracks = [...layout.current.querySelectorAll('.pitch-ad-track')]
    function fitTracks() {
      const count = Math.max(...tracks.map(track => {
        const repeatHeight = track.querySelector('.pitch-ad-repeat').offsetHeight
        return repeatHeight ? Math.ceil(track.clientHeight / repeatHeight) + 1 : 2
      }))
      setRepeats(count)
    }
    fitTracks()
    if (!('ResizeObserver' in window)) return
    const observer = new ResizeObserver(fitTracks)
    tracks.forEach(track => observer.observe(track))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const surface = layout.current
    surface.setAttribute('data-ad-controls', '')
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const slots = new Map()
    const clocks = Array.from({ length: railSlots * 2 }, (_, index) => ({
      elapsed: 0, rotation: 0, duration: placements[index % placements.length],
    }))
    const visible = new Set()
    let scene
    let loading = false
    let stopped = false
    // let manuallyPaused = false
    let frame = 0
    let lastTime = 0

    function animate(time) {
      frame = requestAnimationFrame(animate)
      const delta = lastTime ? time - lastTime : 0
      if (lastTime && delta < frameInterval - 1) return
      lastTime = time
      let changed = false
      const visibleIndices = new Set()
      for (const slot of visible) visibleIndices.add(slot.index)
      for (const index of visibleIndices) {
        const clock = clocks[index]
        clock.elapsed += delta
        const turn = Math.floor(clock.elapsed / clock.duration)
        if (turn !== clock.rotation) {
          clock.rotation = turn
          rotation.deal(index, turn, visibleIndices)
          changed = true
        }
      }
      for (const slot of visible) {
        const { elapsed, duration } = clocks[slot.index]
        const progress = elapsed % duration / duration
        slot.element.style.setProperty('--ad-progress', progress)
        const product = slot.element.dataset.adProduct
        if (scene && product !== undefined) {
          slot.canvas.toggleAttribute('data-ready', scene.draw(slot.canvas, Number(product), elapsed / 1000, progress, slot.index))
        }
      }
      if (changed) setAds(rotation.slots.slice())
    }

    function syncPlayback() {
      const enabled = motion.matches && !document.hidden // && !manuallyPaused
      const running = enabled && visible.size > 0
      for (const slot of slots.values()) {
        slot.element.toggleAttribute('data-running', enabled && visible.has(slot))
        if (!motion.matches) slot.canvas.removeAttribute('data-ready')
      }
      if (running && !frame) frame = requestAnimationFrame(animate)
      if (!running) {
        cancelAnimationFrame(frame)
        frame = 0
        lastTime = 0
      }
      if (running && !loading) {
        loading = true
        import('./site-ad-scene.js').then(({ mountAdStudio }) => {
          if (!stopped) scene = mountAdStudio(campaigns)
        }).catch(() => {
          // The printed artwork and campaign rotation also work without WebGL.
        })
      }
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const slot = slots.get(entry.target)
        if (!slot) {
          if (entry.target.classList.contains('pitch-ad-track')) entry.target.toggleAttribute('data-running', entry.isIntersecting)
        } else if (entry.isIntersecting) visible.add(slot)
        else visible.delete(slot)
      }
      syncPlayback()
    })
    const rails = surface.querySelectorAll('.pitch-ad-track')
    rails.forEach(element => observer.observe(element))
    motion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    playback.current = {
      // pause(value) {
      //   manuallyPaused = value
      //   syncPlayback()
      // },
      syncSlots() {
        for (const [element, slot] of slots) {
          if (surface.contains(element)) continue
          observer.unobserve(element)
          slots.delete(element)
          visible.delete(slot)
        }
        for (const element of surface.querySelectorAll('[data-ad-slot]')) {
          if (slots.has(element)) continue
          const index = Number(element.dataset.adSlot)
          slots.set(element, { element, index, canvas: element.querySelector('canvas') })
          observer.observe(element)
        }
        syncPlayback()
      },
    }

    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      motion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
      scene?.dispose()
      surface.removeAttribute('data-ad-controls')
      rails.forEach(element => element.removeAttribute('data-running'))
      playback.current = null
    }
  }, [rotation])

  // useEffect(() => { playback.current?.pause(paused) }, [paused])
  useEffect(() => { playback.current?.syncSlots() }, [repeats])

  function renderRail(side) {
    return <div className="pitch-ad-track">
      <div className="pitch-ad-belt">
        {Array.from({ length: repeats }, (_, repeat) => <div className="pitch-ad-repeat" key={repeat} aria-hidden={repeat > 0 || undefined}>
          {Array.from({ length: railSlots }, (_, row) => {
            const index = row * 2 + side
            return <AdSlot key={index} index={index} campaign={ads[index]} />
          })}
        </div>)}
      </div>
    </div>
  }

  // The pause control also used data-ads-paused={paused || undefined} on this layout.
  return <div className="site-ad-layout" ref={layout}>
    <div className="site-ad-main">{children}</div>
    <aside className="pitch-ad-rail pitch-ad-rail-left" aria-label="Anuncios, primer bloque">
      {/* <div className="pitch-ad-rail-label">
        <span>ESPACIO ADS</span>
        <button className="pitch-ad-pause" type="button" aria-label="Pausar anuncios" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
          <span aria-hidden="true">{paused ? '▶ Reanudar' : 'Ⅱ Pausar'}</span>
        </button>
      </div> */}
      {renderRail(0)}
    </aside>
    <aside className="pitch-ad-rail pitch-ad-rail-right" aria-label="Anuncios, segundo bloque">
      {/* <div className="pitch-ad-rail-label"><span>ESPACIO ADS</span><b>PUBLICIDAD</b></div> */}
      {renderRail(1)}
    </aside>
  </div>
}
