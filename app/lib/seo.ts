import { type Project, site } from "./content";

export const siteUrl = "https://edoardopallaoro.com";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

const instagramUrl = `https://www.instagram.com/${site.instagram}/`;

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

function locality() {
  const [city, country] = (site.location ?? "").split(",").map((part) => part.trim());
  return city ? { "@type": "PostalAddress", addressLocality: city, ...(country ? { addressCountry: country } : {}) } : undefined;
}

export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: siteUrl,
        jobTitle: site.discipline,
        description: site.bio ?? site.description,
        email: `mailto:${site.email}`,
        image: absoluteUrl("/opengraph-image.png"),
        address: locality(),
        sameAs: [instagramUrl],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };
}

export function projectSchema(project: Project) {
  const url = absoluteUrl(`/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageGallery",
        "@id": `${url}#gallery`,
        url,
        name: project.story ? `${project.title}, ${project.story}` : project.title,
        description: projectDescription(project),
        genre: project.category,
        ...(project.year ? { dateCreated: String(project.year) } : {}),
        dateModified: project.updatedAt,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        creator: { "@id": personId },
        author: { "@id": personId },
        primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(project.cover.src) },
        image: project.photos.map((photo, index) => ({
          "@type": "ImageObject",
          contentUrl: absoluteUrl(photo.src),
          width: photo.width,
          height: photo.height,
          caption: `${project.title}, photograph ${index + 1} by ${site.name}`,
          creator: { "@id": personId },
          creditText: site.name,
          copyrightNotice: `© ${site.name}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Archive", item: absoluteUrl("/archive") },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}

export function projectDescription(project: Project) {
  const subject = project.story ? `${project.title}, ${project.story}` : project.title;
  const place = site.location ? ` based in ${site.location}` : "";
  return `${subject}. ${project.category} photography by ${site.name}, fashion and portrait photographer${place}. ${project.photos.length} images.`;
}

type PageMetadataInput = {
  path: string;
  title?: string;
  description: string;
};

const shareImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name };

export function pageMetadata({ path, title, description }: PageMetadataInput) {
  const shareTitle = title ? `${title}, ${site.name}` : `${site.name}, ${site.discipline}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      siteName: site.name,
      locale: "en_GB",
      url: path,
      title: shareTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: shareTitle,
      description,
      images: [shareImage],
    },
  };
}
