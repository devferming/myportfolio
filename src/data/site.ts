/**
 * Datos de contacto y enlaces. Completa los campos vacíos:
 * mientras estén vacíos, el botón o enlace correspondiente no se muestra.
 */
export const SITE = {
  url: 'https://gferminportfolio.netlify.app',
  email: '', // ej. 'hola@tudominio.com'
  whatsapp: '', // solo números con código de país, ej. '573001234567'
  linkedin: '', // URL completa del perfil
  github: 'https://github.com/devferming',
  cv: { es: '/CV_ES.pdf', en: '/CV_EN.pdf' },
}

export const whatsappUrl = (text = '') =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : ''
