export default {
  global: {
    Name: 'Estándares y normas asociados a infraestructura TI',
    Description:
      'En esta área se conforman los parámetros y normas que complementan todos los dispositivos que se describen en la infraestructura tecnológica TI teniendo en cuenta el plan de contingencia que describe el diseño y uso para los centros de datos, como utilizar las características de la computación en la nube y la gestión de redes y computadores.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Gestión del riesgo informático',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Indicadores y métricas de calidad',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Manuales y procedimientos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Políticas y normativas',
            hash: 't_1_3',
          },
        ],
      },

      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Plan de contingencia',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Componentes del plan de contingencia',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Etapas del plan de contingencia',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Cadena de custodia',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Etapas de la cadena de custodia',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Tipos de evidencias digitales',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Mecanismos de protección de las evidencias digitales',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Gestión de redes de computadoras y recursos tecnológicos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Funciones',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo:
              'Administración y monitoreo de redes y recursos tecnológicos',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Herramientas para la administración y el monitoreo',
            hash: 't_4_3',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Técnicas de respaldo y recuperación de información',
        desarrolloContenidos: true,
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Activo tecnológico',
      significado:
        'Recurso físico o lógico que posee valor para la organización y contribuye al funcionamiento de los sistemas y servicios de TI.',
    },
    {
      termino: 'Amenaza informática',
      significado:
        'Evento, circunstancia o acción potencial que puede comprometer la seguridad de la información o el funcionamiento de la infraestructura tecnológica.',
    },
    {
      termino: 'Análisis de impacto',
      significado:
        'Proceso que permite determinar las consecuencias operativas, económicas y organizacionales derivadas de una interrupción de los servicios tecnológicos.',
    },
    {
      termino: 'Autenticación',
      significado:
        'Mecanismo mediante el cual se verifica la identidad de un usuario, dispositivo o sistema antes de permitir su acceso a determinados recursos.',
    },
    {
      termino: '<em>Backup</em>',
      significado:
        'Copia de seguridad de datos, archivos, aplicaciones o configuraciones, utilizada para recuperar información ante pérdidas, daños o incidentes informáticos.',
    },
    {
      termino: 'Cadena de custodia',
      significado:
        'Procedimiento documentado que permite preservar la identidad, integridad y trazabilidad de las evidencias durante su recolección, almacenamiento, análisis y disposición final.',
    },
    {
      termino: 'Cifrado',
      significado:
        'Técnica que transforma la información en un formato ilegible para las personas o sistemas que no disponen de los mecanismos de descifrado autorizados.',
    },
    {
      termino: 'Confidencialidad',
      significado:
        'Propiedad de la seguridad de la información que restringe su acceso y divulgación a personas, procesos o sistemas autorizados.',
    },
    {
      termino: 'Continuidad operativa',
      significado:
        'Capacidad de una organización para mantener o restablecer sus actividades y servicios ante situaciones adversas o interrupciones.',
    },
    {
      termino: 'Control de acceso',
      significado:
        'Conjunto de mecanismos que regulan los permisos y privilegios de acceso a los recursos tecnológicos y sistemas de información.',
    },
    {
      termino: 'Criticidad',
      significado:
        'Nivel de importancia de un activo, proceso o servicio, determinado según las consecuencias que podría generar su afectación o interrupción.',
    },
    {
      termino: '<em>Dashboard</em>',
      significado:
        'Panel de visualización que presenta indicadores, métricas, alertas y gráficos para facilitar el seguimiento y análisis del comportamiento de los sistemas tecnológicos.',
    },
    {
      termino: 'Disponibilidad',
      significado:
        'Propiedad que permite que la información, los sistemas y los servicios tecnológicos sean accesibles y utilizables cuando se requieren.',
    },
    {
      termino: 'Evidencia digital',
      significado:
        'Información almacenada, procesada o transmitida mediante dispositivos electrónicos que puede aportar elementos relevantes para una investigación.',
    },
    {
      termino: '<em>Firewall</em>',
      significado:
        'Mecanismo de seguridad que controla el tráfico de red entrante y saliente de acuerdo con reglas previamente establecidas.',
    },
    {
      termino: 'Gestión del riesgo informático',
      significado:
        'Proceso sistemático de identificación, análisis, evaluación, tratamiento y monitoreo de los riesgos asociados a la infraestructura tecnológica.',
    },
    {
      termino: '<em>Hash</em>',
      significado:
        'Valor generado mediante una función matemática aplicada a un conjunto de datos, utilizado, entre otras finalidades, para verificar la integridad de la información.',
    },
    {
      termino: 'Imagen forense',
      significado:
        'Copia obtenida mediante técnicas especializadas que reproduce el contenido accesible de un medio de almacenamiento para su preservación y análisis.',
    },
    {
      termino: 'Incidente informático',
      significado:
        'Evento que compromete o amenaza la seguridad, disponibilidad, integridad o funcionamiento de los sistemas y servicios tecnológicos.',
    },
    {
      termino: 'Indicador de calidad',
      significado:
        'Medida que permite valorar el cumplimiento de los objetivos, requisitos y condiciones establecidos para un proceso o servicio tecnológico.',
    },
    {
      termino: 'Infraestructura tecnológica',
      significado:
        'Conjunto de equipos, redes, sistemas, aplicaciones, instalaciones y servicios que soportan las operaciones de TI de una organización.',
    },
    {
      termino: 'Integridad',
      significado:
        'Propiedad que permite preservar la exactitud y totalidad de la información, evitando modificaciones o alteraciones no autorizadas.',
    },
    {
      termino: '<em>Log</em>',
      significado:
        'Registro cronológico de eventos, actividades, accesos y novedades generados por los dispositivos, aplicaciones y sistemas informáticos.',
    },
    {
      termino: 'Manual técnico',
      significado:
        'Documento que contiene especificaciones, instrucciones y orientaciones para la instalación, configuración, administración y mantenimiento de los recursos tecnológicos.',
    },
    {
      termino: 'Metadatos',
      significado:
        'Datos que describen las características, procedencia, estructura y propiedades de otros datos o archivos digitales.',
    },
    {
      termino: 'Métrica',
      significado:
        'Medición cuantitativa utilizada para conocer y analizar el comportamiento de una variable, proceso, recurso o servicio tecnológico.',
    },
    {
      termino: 'Monitoreo',
      significado:
        'Proceso continuo o periódico de supervisión y análisis de las condiciones de funcionamiento de los sistemas, redes y recursos tecnológicos.',
    },
    {
      termino: 'Plan de contingencia',
      significado:
        'Instrumento que establece estrategias, procedimientos, recursos y responsabilidades para responder ante situaciones que puedan interrumpir las operaciones tecnológicas.',
    },
    {
      termino: 'Política de seguridad',
      significado:
        'Conjunto de directrices y lineamientos organizacionales que orientan la protección de la información y el uso adecuado de los recursos tecnológicos.',
    },
    {
      termino: 'Redundancia tecnológica',
      significado:
        'Incorporación de componentes, sistemas o recursos alternativos que permiten mantener o restablecer los servicios ante la falla de los elementos principales.',
    },
    {
      termino: 'Riesgo residual',
      significado:
        'Nivel de riesgo que permanece después de implementar las medidas de tratamiento y los mecanismos de control establecidos.',
    },
    {
      termino: 'RPO (<em>Recovery Point Objective</em>)',
      significado:
        'Objetivo de punto de recuperación que establece la pérdida máxima de información tolerable, expresada en unidades de tiempo.',
    },
    {
      termino: 'RTO (<em>Recovery Time Objective</em>)',
      significado:
        'Objetivo de tiempo de recuperación que establece el periodo máximo previsto para restablecer un sistema o servicio después de una interrupción.',
    },
    {
      termino: '<em>Snapshot</em>',
      significado:
        'Instantánea que representa el estado de un volumen, sistema o recurso de almacenamiento en un momento determinado, facilitando su posterior recuperación.',
    },
    {
      termino: 'Vulnerabilidad',
      significado:
        'Debilidad presente en un sistema, dispositivo, aplicación o procedimiento que puede ser aprovechada por una amenaza y comprometer la seguridad de la infraestructura tecnológica.',
    },
  ],
  referencias: [
    {
      referencia:
        'Amazon Web Services. (s. f.-a). Configurar el bloqueo de objetos de S3.',
      link: 'https://docs.aws.amazon.com/es_es/AmazonS3/latest/userguide/object-lock-configure.html',
    },
    {
      referencia:
        'Amazon Web Services. (s. f.-b). Escenarios de recuperación de desastres.',
      link: 'https://docs.aws.amazon.com/es_es/prescriptive-guidance/latest/sql-server-ec2-ha-dr/dr-scenarios.html',
    },
    {
      referencia: 'Cloudflare. (s. f.). ¿Qué es el enrutamiento?',
      link: 'https://www.cloudflare.com/es-es/learning/network-layer/what-is-routing/',
    },
    {
      referencia:
        'Departamento Administrativo de la Función Pública. (2018). Guía para la construcción y análisis de indicadores de gestión (versión 4).',
      link: 'https://www1.funcionpublica.gov.co/documents/34645357/34702994/Guia-construccion-analisis-indicadores-gestion-v4.pdf/e44682b6-8161-3d13-7e39-1eb6d341072b?t=1683821988453',
    },
    {
      referencia: 'IBM. (s. f.-a). ¿Qué es la gestión de redes?',
      link: 'https://www.ibm.com/es-es/think/topics/network-management',
    },
    {
      referencia:
        'Instituto Nacional de Ciberseguridad. (s. f.-a). Procedimiento de gestión de ciberincidentes para el sector privado y la ciudadanía.',
      link: 'https://www.incibe.es/sites/default/files/contenidos/guias/doc/incibe-cert_gestion_ciberincidentes_sector_privado.pdf',
    },
    {
      referencia:
        'Ley 1273 de 2009. Por medio de la cual se modifica el Código Penal, se crea un nuevo bien jurídico tutelado denominado «De la protección de la información y de los datos» y se preservan integralmente los sistemas que utilicen las tecnologías de la información y las comunicaciones, entre otras disposiciones. 5 de enero de 2009. Diario Oficial No. 47.223.',
      link: 'https://www.anm.gov.co/sites/default/files/ley_1273_2009.pdf',
    },
    {
      referencia:
        'Ministerio de Educación Nacional. (s. f.). Manual de seguridad informática. Bogotá, Colombia.',
      link: 'https://www.mineducacion.gov.co/1759/articles-322548_Manual_de_Seguridad_Informatica_.pdf',
    },
    {
      referencia:
        'Ministerio de Tecnologías de la Información y las Comunicaciones. (2025). Documento maestro de los lineamientos del Modelo de Seguridad y Privacidad de la Información (versión 5).',
      link: 'https://gobiernodigital.mintic.gov.co/692/articles-418986_recurso_1.pdf',
    },
    {
      referencia:
        'Políticas de Operación Proceso de Tecnologías de la Información. Función Pública. (2020, marzo).',
      link: 'https://www.funcionpublica.gov.co/documents/418537/36701283/politica-de-seguridad-de-la-informacion.pdf.pdf/325019e5-a92f-0b44-3676-2356bd71240c?t=1586355315672',
    },
    {
      referencia:
        'Ramírez Riveros, D. A., & Castro Serrato, E. F. (2018). Análisis de la evidencia digital en Colombia como soporte judicial de delitos informáticos mediante cadena de custodia [Proyecto aplicado de especialización, Universidad Nacional Abierta y a Distancia]. Repositorio Institucional UNAD.',
      link: 'https://repository.unad.edu.co/handle/10596/17370',
    },
    {
      referencia:
        'Unidad Administrativa Especial de Servicios Públicos. (2024). Análisis, documentación y preservación de la evidencia digital (versión 1).',
      link: 'https://www.uaesp.gov.co/mipg/documentos-sig/gestionti/protocolos/GTI-PT-03%20V1%20An%C3%A1lisis%20documentaci%C3%B3n%20y%20preservaci%C3%B3n%20de%20la%20evidencia%20digital.pdf',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Fabio Fonseca Arguelles',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Jonathan Adié Villafañe',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
