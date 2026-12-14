// Le glossaire n'existe que s'il contient au moins un terme publiable.
export default {
  eleventyComputed: {
    permalink: (data) => (data.pagesVisibles.glossaire ? "/glossaire/" : false),
    eleventyExcludeFromCollections: (data) => !data.pagesVisibles.glossaire,
  },
};
