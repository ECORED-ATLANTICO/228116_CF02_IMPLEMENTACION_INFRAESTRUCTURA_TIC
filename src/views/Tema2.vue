<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Plan de contingencia

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Se refiere a la metodología o los pasos que se deben seguir cuando se detecta una falla en el desarrollo normal del sistema de información de una empresa. El funcionario debe informar a su jefe de área para que a su vez este corrobore con el líder de la oficina de sistemas las posibles fallas presentadas, así se determinará que en efecto se trata de una falla informática y no de una falsa alarma. 

    p El área de trabajo de la oficina de sistemas evaluará y realizará un dictamen sobre si el daño se presenta en una parte o en la totalidad de la red e informará a los jefes de cada zona, centro y/o líderes de los procesos afectados para que comiencen el uso de los procedimientos y formatos manuales que se describen en las políticas privadas de cada organización, y con base en la naturaleza de la tarea que se desarrolle. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/2.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        .bg-img-azul.p-4.py-3.rounded-4
          p.mb-0 La formulación de un plan de contingencia requiere establecer objetivos claros que orienten las acciones del personal responsable de la infraestructura tecnológica ante situaciones imprevistas. Estos objetivos deben responder a las necesidades operativas, los niveles de riesgo y la criticidad de los servicios de TI, proporcionando una base para la planificación y coordinación de las actividades de prevención, respuesta y recuperación.
    
    p.mb-5 A continuación, se presentan los principales objetivos de un plan de contingencia. 

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 2.
          span Objetivos de un plan de contingencia
        img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema2/3-mob.svg", alt="La figura representa los propósitos que orientan la actuación de una organización ante situaciones imprevistas que puedan afectar su infraestructura tecnológica. En un entorno laboral real, se relacionan ocho elementos que destacan la importancia de anticiparse a posibles interrupciones, minimizar sus consecuencias y coordinar las acciones del personal responsable, fortaleciendo la capacidad de respuesta, la protección de los recursos tecnológicos y el restablecimiento oportuno de las condiciones normales de funcionamiento.")
        img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema2/3.svg", alt="La figura representa los propósitos que orientan la actuación de una organización ante situaciones imprevistas que puedan afectar su infraestructura tecnológica. En un entorno laboral real, se relacionan ocho elementos que destacan la importancia de anticiparse a posibles interrupciones, minimizar sus consecuencias y coordinar las acciones del personal responsable, fortaleciendo la capacidad de respuesta, la protección de los recursos tecnológicos y el restablecimiento oportuno de las condiciones normales de funcionamiento.")

    .row.justify-content-center
      .col-xl-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 En caso de un siniestro, un desastre natural o de la pérdida total de comunicación, los coordinadores de centro o líderes de proceso tienen la autonomía para definir en qué momento se deben comenzar a utilizar los procedimientos y formatos manuales en pro de recuperar y salvaguardar la información que aún no haya sido afectada, en aras de empezar el proceso de recuperación de aquella en la que se han generado daños. 

    separador
    
    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Componentes del plan de contingencia

    p.mb-4 La estructuración de un plan de contingencia requiere integrar diferentes elementos que permitan organizar las acciones de prevención, respuesta y recuperación ante situaciones que comprometan la operación tecnológica. 

    .row.justify-content-center.align-items-center.z-2
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Identificación de riesgos")
            p.mb-0 Reconocer las amenazas, vulnerabilidades y posibles eventos que puedan afectar los activos, sistemas y servicios tecnológicos. Esta identificación permite anticipar situaciones que puedan comprometer la disponibilidad, integridad o seguridad de la información, así como establecer medidas preventivas para reducir su probabilidad e impacto. 
          div(titulo="Análisis de impacto y prioridades de recuperación")
            p.mb-0 los servicios tecnológicos. Este análisis permite identificar los procesos críticos, establecer los tiempos máximos tolerables de interrupción y definir el orden de prioridad para recuperar los sistemas y recursos afectados. 
          div(titulo="Estrategias de contingencia")
            p.mb-0 Definir alternativas de operación, mecanismos de respaldo, redundancia tecnológica y recursos que permitan minimizar los efectos de una interrupción. Estas estrategias deben contemplar escenarios de falla, disponibilidad de infraestructura alterna y procedimientos para mantener la continuidad de las actividades esenciales. 
          div(titulo="Roles, responsabilidades y procedimientos de respuesta")
            p.mb-0 Asignar las funciones, niveles de autoridad y responsabilidades del personal encargado de coordinar y ejecutar las acciones de contingencia. También se deben establecer los criterios de activación del plan, las actividades inmediatas, los canales de comunicación y los mecanismos de coordinación para atender y controlar los incidentes de manera oportuna. 
          div(titulo="Recuperación, restablecimiento y pruebas")
            p.mb-0 Organizar las acciones técnicas necesarias para restaurar la información, los equipos, las aplicaciones y los servicios tecnológicos afectados, verificando su correcto funcionamiento antes de reanudar las operaciones. La efectividad de estos procedimientos debe comprobarse mediante pruebas y simulacros que permitan evaluar la capacidad de respuesta e identificar posibles deficiencias. 
          div(titulo="Seguimiento y actualización")
            p.mb-0 Evaluar periódicamente el funcionamiento del plan, documentar los resultados de las pruebas y registrar las lecciones aprendidas durante la atención de incidentes. Asimismo, incorporar los cambios tecnológicos, operativos y organizacionales que puedan afectar su aplicación, garantizando que las estrategias y procedimientos se mantengan vigentes y respondan a las necesidades de la organización. 

      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/4.png", alt="")

    separador

    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Etapas del plan de contingencia

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-4.col-lg-2
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/5.png", alt="" data-aos="zoom-in-down")
      .col-lg-10
        p De acuerdo con el momento en que se desarrollan las acciones, el plan de contingencia puede organizarse en tres etapas fundamentales: 
        TabsA
          .tarjeta.bg-secundario-s5.p-4(titulo="Prevención (antes) ")
            p.mb-0 Identificar los riesgos, implementar controles de seguridad y establecer medidas que reduzcan la probabilidad de interrupciones en los servicios tecnológicos. Esta fase contempla la disponibilidad de recursos alternativos, la generación periódica de copias de seguridad, el mantenimiento de la infraestructura y la capacitación del personal para actuar adecuadamente ante posibles situaciones de emergencia. 
          .tarjeta.bg-secundario-s5.p-4(titulo="Respuesta (durante) ")
            p.mb-0 Activar el plan de contingencia cuando se presente un incidente, coordinar los recursos humanos y tecnológicos disponibles y ejecutar los procedimientos previamente establecidos. Durante esta fase se deben evaluar las condiciones de la situación, mantener una comunicación oportuna con los responsables y aplicar acciones para controlar el incidente, reducir sus consecuencias y garantizar la continuidad de los procesos críticos. 
          .tarjeta.bg-secundario-s5.p-4(titulo="Recuperación (después) ")
            p.mb-0 Restablecer progresivamente las condiciones normales de funcionamiento, restaurar la información y los servicios afectados y verificar su disponibilidad e integridad antes de reanudar completamente las operaciones. Finalmente, documentar las acciones realizadas, evaluar los resultados, identificar las causas del incidente y establecer medidas correctivas y de mejora para fortalecer la capacidad de respuesta de la organización. 

    .row.justify-content-center
      .col-xl-10
        .bg-img-primario.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img(src="@/assets/curso/tema2/6.png", alt="")
            .col-lg-11
              p.mb-0 La efectividad del plan de contingencia depende de su adecuada planificación, documentación, socialización y validación periódica. Su articulación con la gestión del riesgo informático y los planes de continuidad del negocio y recuperación ante desastres fortalece la resiliencia tecnológica de las organizaciones frente a situaciones adversas. 


</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
