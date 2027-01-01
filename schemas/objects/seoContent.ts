import { defineArrayMember, defineType } from 'sanity'

// Texte SEO des villes et catégories : titres H1/H2/H3, gras, italique, listes et liens.
// H1 = grand titre (affiché en très grand sur le site, sans créer un 2e H1 sur la page).
export default defineType({
  name: 'seoContent',
  title: 'Texte SEO (éditeur)',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraphe', value: 'normal' },
        { title: 'Titre H1 (grand titre)', value: 'h1' },
        { title: 'Titre H2', value: 'h2' },
        { title: 'Titre H3', value: 'h3' },
      ],
      lists: [
        { title: 'Liste à puces', value: 'bullet' },
        { title: 'Liste numérotée', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Gras', value: 'strong' },
          { title: 'Italique', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Lien',
            fields: [
              {
                name: 'href',
                type: 'url',
                title: 'Adresse',
                description: 'Lien interne (ex : /categories/relation-serieuse, /regions) ou externe (https://…).',
                validation: (Rule: any) => Rule.uri({ allowRelative: true, scheme: ['http', 'https', 'mailto'] }),
              },
            ],
          },
        ],
      },
    }),
  ],
})
