import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'categorie',
  title: '💝 Catégories',
  type: 'document',
  groups: [
    { name: 'base', title: '📋 Infos', default: true },
    { name: 'content', title: '✍️ Texte de la page' },
    { name: 'seo', title: '🔍 SEO' },
  ],
  fields: [
    defineField({ name: 'nom', title: 'Nom', type: 'string', group: 'base', validation: (r) => r.required() }),
    defineField({
      name: 'slug', title: 'Identifiant URL', type: 'slug', group: 'base',
      options: { source: 'nom', maxLength: 96 },
      description: 'Adresse de la page : /categories/<identifiant>',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'emoji', title: 'Emoji', type: 'string', group: 'base' }),
    defineField({ name: 'description', title: 'Description courte', type: 'text', rows: 2, group: 'base' }),
    defineField({
      name: 'topBlocks', title: '⬆️ Texte au-dessus des profils (éditeur)', type: 'seoContent', group: 'content',
      description: 'Éditeur riche : boutons H1, H2, H3 et lien. Affiché avant la liste des profils.',
    }),
    defineField({
      name: 'bottomBlocks', title: '⬇️ Texte sous les profils (éditeur)', type: 'seoContent', group: 'content',
      description: 'Éditeur riche : boutons H1, H2, H3 et lien. Affiché en bas de la page de la catégorie.',
    }),
    defineField({
      name: 'topContent', title: 'Ancien texte au-dessus (sauvegarde, ne plus modifier)', type: 'text', rows: 6, group: 'content',
      description: 'Sauvegarde de l’ancien texte. Utilisé seulement si le nouveau champ est vide.',
    }),
    defineField({
      name: 'bottomContent', title: 'Ancien texte sous (sauvegarde, ne plus modifier)', type: 'text', rows: 10, group: 'content',
      description: 'Sauvegarde de l’ancien texte. Utilisé seulement si le nouveau champ est vide.',
    }),
    defineField({
      name: 'seoTitle', title: '🔍 Titre SEO', type: 'string', group: 'seo', validation: (r) => r.max(70),
    }),
    defineField({
      name: 'seoDescription', title: '📝 Description SEO', type: 'text', rows: 2, group: 'seo', validation: (r) => r.max(160),
    }),
  ],
  preview: {
    select: { title: 'nom', emoji: 'emoji', slug: 'slug.current' },
    prepare: ({ title, emoji, slug }: any) => ({
      title: `${emoji || ''} ${title || ''}`.trim(),
      subtitle: slug ? `/categories/${slug}` : '⚠️ pas d’identifiant URL',
    }),
  },
})
