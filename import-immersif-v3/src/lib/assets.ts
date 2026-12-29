// Les fichiers déposés dans public/ sont servis tels quels.
// asset('documents/mon-fichier.pdf') fonctionne en local comme une fois déployé.
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
