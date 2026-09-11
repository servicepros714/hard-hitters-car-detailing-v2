import './GallerySection.css'

const PHOTOS = [
  { src: '/images/durango.jpg', alt: 'Dodge Durango after full detail, glossy black finish', span: 'tall' },
  { src: '/images/interior-1.jpg', alt: 'Freshly detailed black leather rear seats', span: 'wide' },
  { src: '/images/camaro.jpg', alt: 'Black Chevrolet Camaro with mirror-like paint finish' },
  { src: '/images/accord.jpg', alt: 'White Honda Accord after exterior detail' },
  { src: '/images/interior-2.jpg', alt: 'Detailed rear leather seats and air vents', span: 'wide' },
  { src: '/images/foam-wash.jpg', alt: 'Vehicle covered in thick foam during hand wash', span: 'tall' },
]

export default function GallerySection() {
  return (
    <section className="section hh-gallery" id="gallery">
      <div className="container">
        <span className="eyebrow">RECENT KNOCKOUTS</span>
        <h2 className="hh-gallery-title">Real cars. Real results.</h2>
        <div className="hh-gallery-grid">
          {PHOTOS.map((p, i) => (
            <div className={`hh-gallery-item ${p.span ? `is-${p.span}` : ''}`} key={i}>
              <img src={p.src} alt={p.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
