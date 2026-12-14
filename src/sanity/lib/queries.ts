import { defineQuery } from 'groq';

/** Réglages du site + une page, en une seule requête. */
export const PAGE_VIEW_QUERY = defineQuery(`{
  "hidden": *[_type == "page" && visible == false].slug.current,
  "settings": *[_type == "settings"][0]{
    siteName,
    contact{ email, phone },
    "cv": cv.asset->url,
    nav[]{ _key, label, "slug": page->slug.current },
    seo{ title, description, "image": image.asset->url, "imageAlt": image.alt }
  },
  "page": *[_type == "page" && slug.current == $slug][0]{
    _id,
    _type,
    title,
    "slug": slug.current,
    visible,
    hero{
      background,
      title,
      kicker,
      intro[]{ _key, _type, style, markDefs[]{ _key, _type, "href": select(page->slug.current == "accueil" => "/", "/" + page->slug.current), tooltip, "pageTitle": page->title }, children[]{ _key, _type, text, marks } },
      lines[]{
        _key,
        text,
        color,
        "linkSlug": link->slug.current,
        image{
          asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
          hotspot,
          crop
        }
      }
    },
    sections[]{
      _key,
      _type,
      _type == "frise" => {
        title,
        steps[]{
          _key,
          age,
          subtitle,
          tone,
          text,
          photos[]{
            _key,
            alt,
            asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
            hotspot,
            crop
          }
        }
      },
      _type == "capsule" => {
        title,
        intro[]{ _key, _type, style, listItem, markDefs[]{ _key, _type, "href": select(page->slug.current == "accueil" => "/", "/" + page->slug.current), tooltip, "pageTitle": page->title }, children[]{ _key, _type, text, marks } },
        questions,

        work{
          title,
          subtitle,
          credit,
          image{
            alt,
            asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
            hotspot,
            crop
          }
        },
        "reel": reel->{
          _id,
          _type,
          kind,
          "video": video.asset->url,
          videoSound,
          label,
          headline,
          subline,
          credit,
          captionTitle,
          caption,
          hashtags,
          likes,
          visuals[]{
            _key,
            alt,
            asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
            hotspot,
            crop
          }
        },
        tone,
        toneEnd,
        format->{ _id, _type, concept, objectif, publication, realisation, declinaison, note }
      },
      _type == "onglets" => {
        title,

        intro[]{ _key, _type, style, listItem, markDefs[]{ _key, _type, "href": select(page->slug.current == "accueil" => "/", "/" + page->slug.current), tooltip, "pageTitle": page->title }, children[]{ _key, _type, text, marks } },
        tone,
        angles[]{
          _key,
          title,
          kind,
          post->{
            _id,
            _type,
            kind,
            label,
            headline,
            subline,
            credit,
            captionTitle,
            caption,
            hashtags,
            likes,
            visuals[]{
              _key,
              alt,
              asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
              hotspot,
              crop
            }
          }
        },
        format->{ _id, _type, concept, objectif, publication, realisation, declinaison, note }
      },
      _type == "coulisses" => {
        title,

        intro[]{ _key, _type, style, listItem, markDefs[]{ _key, _type, "href": select(page->slug.current == "accueil" => "/", "/" + page->slug.current), tooltip, "pageTitle": page->title }, children[]{ _key, _type, text, marks } },
        tone,
        toneEnd,
        regards[]{
          _key,
          label,
          url,
          kicker,
          pageTitle,
          note,
          text,
          image{
            alt,
            asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
            hotspot,
            crop
          },
          image2{
            alt,
            caption,
            asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
            hotspot,
            crop
          },
          post->{
            _id,
            _type,
            kind,
            label,
            headline,
            subline,
            credit,
            captionTitle,
            caption,
            hashtags,
            likes,
            visuals[]{
              _key,
              alt,
              asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
              hotspot,
              crop
            }
          }
        },
        format->{ _id, _type, concept, objectif, publication, realisation, declinaison, note }
      },
      _type == "carrousel" => {
        title,
        intro[]{ _key, _type, style, listItem, markDefs[]{ _key, _type, "href": select(page->slug.current == "accueil" => "/", "/" + page->slug.current), tooltip, "pageTitle": page->title }, children[]{ _key, _type, text, marks } },
        tone,
        slides[]{
          _key,
          tone,
          kicker,
          title,
          titleSize,
          accent,
          text,
          footer,
          image{ alt, asset->{ _id, url, metadata{ dimensions{ width, height, aspectRatio } } } }
        },
        format->{ _id, _type, concept, objectif, publication, realisation, declinaison, note }
      },
      _type == "texte" => {
        kicker,
        title,
        tone,
        body[]{ _key, _type, style, listItem, markDefs[]{ _key, _type, "href": select(page->slug.current == "accueil" => "/", "/" + page->slug.current), tooltip, "pageTitle": page->title }, children[]{ _key, _type, text, marks } },
        documents[]{ _key, title, "file": file.asset->{ url, originalFilename, size }, image{ alt, asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } } } }
      },
      _type == "planDeCom" => {
        title,
        intro[]{ _key, _type, style, listItem, markDefs[]{ _key, _type, "href": select(page->slug.current == "accueil" => "/", "/" + page->slug.current), tooltip, "pageTitle": page->title }, children[]{ _key, _type, text, marks } },
        tone,
        piece->{ title, shortTitle, calendarLabel, venue, note, date, time },
        posts[]->{
          _id,
          kind,
          label,
          headline,
          subline,
          credit,
          caption,
          dayOffset,
          time,
          heading,
          summary,
          channel,
          goal,
          "format": format->{ concept, objectif, publication },
          "target": *[_type == "page" && references(^.format._ref)][0]{
            "slug": slug.current,
            "section": sections[format._ref == ^.^.format._ref][0]{ _key, _type, title }
          },
          visuals[0...1]{
            _key,
            alt,
            asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
            hotspot,
            crop
          },
          planImage{
            _key,
            alt,
            asset->{ _id, url, metadata{ lqip, dimensions{ width, height, aspectRatio } } },
            hotspot,
            crop
          }
        }
      }
    },
    seo{ title, description, "image": image.asset->url, "imageAlt": image.alt }
  }
}`);

/** Offres publiées (une par sous-domaine), la première étant celle par défaut. */
export const OFFRES_QUERY = defineQuery(`*[_type == "version" && defined(slug.current)] | order(isDefault desc, _createdAt asc){ "slug": slug.current, isDefault, seo{ title, description, "image": image.asset->url, "imageAlt": image.alt } }`);
