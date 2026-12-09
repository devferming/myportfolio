/**
 * Datos de contacto y enlaces. Completa los campos vacíos:
 * mientras estén vacíos, el botón o enlace correspondiente no se muestra.
 */
export const SITE = {
  url: 'https://gferminportfolio.netlify.app',
  email: 'devferming@gmail.com',
  whatsapp: '573145872733', // solo números, con código de país
  linkedin: 'https://www.linkedin.com/in/devferming',
  github: 'https://github.com/devferming',
  cv: { es: '/CV_ES.pdf', en: '/CV_EN.pdf' },
}

export const whatsappUrl = (text = '') =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : ''
