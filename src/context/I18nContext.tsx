import React, { createContext, useContext, useState } from 'react';

type Lang = 'es' | 'en';

const dict = {
  es: {
    menu: {
      home: 'Inicio',
      cotillon: 'Cotillón',
      bano: 'Baño',
      infantes: 'Infantes',
      cocina: 'Cocina',
      decoracion: 'Decoración',
      dormitorio: 'Dormitorio',
      ferreteria: 'Ferretería',
      iluminacion: 'Iluminación',
      jardin: 'Jardín',
      living: 'Living, Comedor',
      mascotas: 'Mascotas',
      oficina: 'Oficina y Papelería',
      indumentaria: 'Indumentaria',
      salud: 'Salud y Belleza',
      ofertas: 'Ofertas',
      contacto: 'Contacto',
      searchPlaceholder: 'Buscar...',
      products: 'PRODUCTOS'
    },
    home: {
      artificialPlants: 'PLANTAS ARTIFICIALES',
      hardware: 'FERRETERÍA',
      kitchen: 'COCINA',
      gardenExterior: 'JARDÍN Y EXTERIOR',
      bathroomArticles: 'ARTÍCULOS DE BAÑO',
      kidsZone: 'ZONA INFANTIL',
      illumination: 'ILUMINACIÓN',
      promoMopaTitle: 'Mopa Trapeador con Escurridor Cabeza Giratoria Reutilizable',
      promoPanelTitle: 'Panel WPC Decorativo Pared Revestimiento Símil Madera',
      now: 'Ahora',
      featured: 'DESTACADOS',
      buy: 'COMPRAR'
    },
    footer: {
      newsletterTitle: 'Boletín por email',
      newsletterPlaceholder: 'Tu email',
      register: 'Registrarme',
      followUs: 'Seguinos',
      aboutUs: 'Nosotros',
      company: 'Empresa',
      location: 'Ubicación',
      news: 'Noticias',
      contact: 'Contacto',
      store: 'Tienda',
      featured: 'Destacados',
      new: 'Nuevos',
      offers: 'Ofertas',
      brands: 'Marcas',
      wholesale: 'Venta por mayor',
      help: 'Ayuda',
      questions: 'Preguntas',
      shipping: 'Envíos',
      paymentMethods: 'Formas de pago',
      conditions: 'Condiciones',
      privacy: 'Privacidad',
      myAccount: 'Mi cuenta',
      newsletter: 'Boletín'
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Contacta con nuestro equipo y en muy breve te daremos respuesta.',
      thanks: 'Gracias por tu tiempo.',
      formTitle: 'Formulario de contacto',
      nameLabel: 'Nombre y apellido *',
      phoneLabel: 'Teléfono *',
      emailLabel: 'Email *',
      subjectLabel: 'Asunto',
      messageLabel: 'Mensaje *',
      newsletterLabel: 'Boletín por email',
      send: 'Enviar',
      privacyNote: 'Los datos suministrados son confidenciales y serán tratados como privados. Gracias por el interés.',
      simulated: 'Formulario enviado (Simulación)'
    },
    resume: {
      title: 'Resumen de datos',
      noData: 'No hay datos. Redirigiendo al formulario...',
      goToForm: 'Ir al formulario',
      edit: 'Editar'
    },
    products: {
      solarLamp: "Lámpara Solar con Sensor Redonda",
      ledLights: "50 Luces Led Guirnalda 5 Metros",
      himalayanLamp: "Lampara del Himalaya Sal 2kg",
      aluLamp: "Lampara de Aluminio Colgante",
      spare: "Repuesto",
      tool: "Herramienta",
      toolSet: "Set Herramientas",
      decoProd: "Producto Deco",
      kitchenAcc: "Accesorio Cocina",
      lintRemover: "Quita pelusa",
      shoeStorage: "Guarda zapatillas",
      kibbleContainer: "Recipiente de croquetas",
      dogToy: "Juguete de perros",
      hairRemover: "Maquina de quitar pelo",
      machine: "Maquina",
      basket: "Canastilla",
      example1: "Producto Ejemplo 1",
      example2: "Producto Ejemplo 2",
      example3: "Producto Ejemplo 3",
      example4: "Producto Ejemplo 4",
      example5: "Producto Ejemplo 5"
    }
  },
  en: {
    menu: {
      home: 'Home',
      cotillon: 'Party Supplies',
      bano: 'Bathroom',
      infantes: 'Kids',
      cocina: 'Kitchen',
      decoracion: 'Decoration',
      dormitorio: 'Bedroom',
      ferreteria: 'Hardware',
      iluminacion: 'Lighting',
      jardin: 'Garden',
      living: 'Living, Dining',
      mascotas: 'Pets',
      oficina: 'Office & Stationery',
      indumentaria: 'Clothing',
      salud: 'Health & Beauty',
      ofertas: 'Deals',
      contacto: 'Contact',
      searchPlaceholder: 'Search...',
      products: 'PRODUCTS'
    },
    home: {
      artificialPlants: 'ARTIFICIAL PLANTS',
      hardware: 'HARDWARE',
      kitchen: 'KITCHEN',
      gardenExterior: 'GARDEN & EXTERIOR',
      bathroomArticles: 'BATHROOM ARTICLES',
      kidsZone: 'KIDS ZONE',
      illumination: 'LIGHTING',
      promoMopaTitle: 'Mop Wringer Rotary Head Reusable',
      promoPanelTitle: 'WPC Decorative Wall Panel Wood Simile',
      now: 'Now',
      featured: 'FEATURED',
      buy: 'BUY'
    },
    footer: {
      newsletterTitle: 'Email Newsletter',
      newsletterPlaceholder: 'Your email',
      register: 'Sign Up',
      followUs: 'Follow Us',
      aboutUs: 'About Us',
      company: 'Company',
      location: 'Location',
      news: 'News',
      contact: 'Contact',
      store: 'Store',
      featured: 'Featured',
      new: 'New',
      offers: 'Offers',
      brands: 'Brands',
      wholesale: 'Wholesale',
      help: 'Help',
      questions: 'Questions',
      shipping: 'Shipping',
      paymentMethods: 'Payment Methods',
      conditions: 'Conditions',
      privacy: 'Privacy',
      myAccount: 'My Account',
      newsletter: 'Newsletter'
    },
    contact: {
      title: 'Contact',
      subtitle: 'Contact our team and we will answer you shortly.',
      thanks: 'Thank you for your time.',
      formTitle: 'Contact Form',
      nameLabel: 'Name and Surname *',
      phoneLabel: 'Phone *',
      emailLabel: 'Email *',
      subjectLabel: 'Subject',
      messageLabel: 'Message *',
      newsletterLabel: 'Email Newsletter',
      send: 'Send',
      privacyNote: 'The data supplied is confidential and will be treated as private. Thank you for your interest.',
      simulated: 'Form sent (Simulation)'
    },
    resume: {
      title: 'Data Summary',
      noData: 'No data. Redirecting to form...',
      goToForm: 'Go to form',
      edit: 'Edit'
    },
    products: {
      solarLamp: "Solar Sensor Round Lamp",
      ledLights: "50 LED String Lights 5 Meters",
      himalayanLamp: "Himalayan Salt Lamp 2kg",
      aluLamp: "Aluminum Pendant Lamp",
      spare: "Spare Part",
      tool: "Tool",
      toolSet: "Tool Set",
      decoProd: "Decor Product",
      kitchenAcc: "Kitchen Accessory",
      lintRemover: "Lint Remover",
      shoeStorage: "Shoe Storage",
      kibbleContainer: "Kibble Container",
      dogToy: "Dog Toy",
      hairRemover: "Hair Remover Machine",
      machine: "Machine",
      basket: "Basket",
      example1: "Example Product 1",
      example2: "Example Product 2",
      example3: "Example Product 3",
      example4: "Example Product 4",
      example5: "Example Product 5"
    }
  },
};

const I18nContext = createContext<{
  lang: Lang;
  t: typeof dict['es'];
  switchLang: () => void;
}>({ lang: 'es', t: dict.es, switchLang: () => { } });

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang');
    return (saved === 'es' || saved === 'en') ? saved : 'es';
  });

  const switchLang = () => {
    const next = lang === 'es' ? 'en' : 'es';
    setLang(next);
    localStorage.setItem('lang', next);
  };
  return <I18nContext.Provider value={{ lang, t: dict[lang], switchLang }}>{children}</I18nContext.Provider>;
};

export const useI18n = () => useContext(I18nContext);