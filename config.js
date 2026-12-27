/**
 * DestravStudio — Configuração Central do Site
 * --------------------------------------------
 * Edite este arquivo para atualizar links de download (.exe, .apk, PWA),
 * contato, WhatsApp e redes sociais sem precisar mexer no HTML ou CSS.
 *
 * Formato clássico (window.DESTRAV_CONFIG) para funcionar tanto via file://
 * (abrindo index.html direto) quanto hospedado no Firebase / Netlify / Vercel.
 */

window.DESTRAV_CONFIG = {
  brand: {
    name: "DestravStudio",
    tagline: "Software direto ao ponto para destravar sua rotina criativa e produtiva.",
    email: "paulojas3223@gmail.com",
    // Opcional: número completo com DDI + DDD, somente dígitos. Ex.: "5511999999999"
    whatsapp: "",
    // Opcional: links completos das redes sociais. Deixe "" para ocultar.
    github: "",
    instagram: "",
    year: 2026
  },

  apps: {
    fazai: {
      name: "FAZAI",
      version: "3.3.0",
      badge: "Produtividade & Equipes",
      webUrl: "https://fazai-app-2026.web.app",
      // Cole aqui o link público do instalador (ex.: GitHub Releases / Firebase Storage)
      windowsDownloadUrl: "",
      windowsFileName: "FAZAI-Instalador-3.3.0.exe",
      windowsFileSize: "~86 MB",
      windowsRequirements: "Windows 10 / 11 (64-bit) · Funciona 100% offline"
    },

    troca: {
      name: "Troca",
      version: "2.0.0",
      badge: "Mídia, Gráfica & IA Local",
      // Cole aqui os links públicos quando publicar os binários ou servidor PWA
      windowsDownloadUrl: "",
      windowsFileName: "Setup_Troca_v2.0.0.exe",
      windowsFileSize: "Instalador Windows",
      windowsRequirements: "Windows 11 / 10 (64-bit) · GPU NVENC/AMF/QSV opcional",
      androidApkUrl: "",
      androidFileName: "Troca.apk",
      androidFileSize: "~125 MB",
      androidRequirements: "Android 8.0+ · Permitir fontes desconhecidas",
      pwaUrl: "",
      pwaRequirements: "Navegador Chrome/Edge em HTTPS (instala como app Android)"
    }
  }
};
