import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

/** Tablet / phone home for the property video: its own band between the Hero and Key Highlights. */
export default function VideoSection({ data, children }) {
  return (
    <section id="property-video" className="bg-cream-50 py-14 sm:py-16" aria-labelledby="property-video-title">
      <div className="container-site">
        <SectionHeading id="property-video-title" align="center" eyebrow={data.eyebrow} title={data.heading} description={data.subheading} />
        <Reveal className="mx-auto mt-8 w-[clamp(190px,58vw,240px)] sm:mt-10">{children}</Reveal>
      </div>
    </section>
  )
}
