import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Sobre } from "@/components/sections/Sobre";
import { Portfolio } from "@/components/sections/Portfolio";
import { Servicos } from "@/components/sections/Servicos";
import { Dono } from "@/components/sections/Dono";
import { Depoimentos } from "@/components/sections/Depoimentos";
import { Localizacao } from "@/components/sections/Localizacao";
import { Contato } from "@/components/sections/Contato";
import { Footer } from "@/components/sections/Footer";
import { FloatingContact } from "@/components/ui/FloatingContact";
import { siteContent } from "@/content/site.config";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { formatAddress } from "@/lib/maps";
import { hasItems } from "@/lib/optional";

export default function Home() {
  const { business, owner, contact, location, about, services, portfolio, testimonials, privacy } =
    siteContent;

  const whatsappHref = buildWhatsappLink(contact.whatsapp, {
    defaultMessage: contact.whatsappDefaultMessage,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: business.name,
    description: business.description,
    telephone: contact.phone ?? contact.whatsapp,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.addressLine,
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.postalCode,
      addressCountry: "BR",
    },
    ...(location.coordinates
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: location.coordinates.lat,
            longitude: location.coordinates.lng,
          },
        }
      : {}),
    sameAs: contact.socials?.map((s) => s.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav businessName={business.name} logo={business.logo} whatsappHref={whatsappHref} />
      <main id="conteudo">
        <Hero
          businessName={business.name}
          tagline={business.tagline}
          socialProof={business.socialProof}
          whatsappHref={whatsappHref}
          image={{ src: "/content/hero.svg", alt: `Arranjo floral da ${business.name}` }}
        />
        {about ? <Sobre about={about} /> : null}
        <Portfolio
          items={portfolio}
          whatsappNumber={contact.whatsapp}
          whatsappDefaultMessage={contact.whatsappDefaultMessage}
        />
        <Servicos services={services} />
        <Dono owner={owner} />
        {hasItems(testimonials) ? <Depoimentos testimonials={testimonials} /> : null}
        <Localizacao location={location} />
        <Contato
          whatsappHref={whatsappHref}
          phone={contact.phone}
          consentLabel={privacy.consentLabel}
        />
      </main>
      <Footer
        businessName={business.name}
        logo={business.logo}
        tagline={business.tagline}
        socials={contact.socials}
      />
      <FloatingContact href={whatsappHref} />
      <span className="sr-only">{formatAddress(location)}</span>
    </>
  );
}
