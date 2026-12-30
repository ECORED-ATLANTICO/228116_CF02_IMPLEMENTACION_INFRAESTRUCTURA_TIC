<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
  
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/intro.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La creciente dependencia de los servicios tecnológicos exige implementar mecanismos de gestión y control que permitan minimizar los riesgos, proteger la información y garantizar la continuidad operativa. Para ello, la aplicación de normas, estándares técnicos y buenas prácticas resulta fundamental en la administración de la infraestructura de tecnologías de la información (TI).

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/intro-2.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 La gestión del riesgo informático es un proceso esencial que se desarrolla a lo largo de los cinco temas del componente formativo. Cada tema se enfoca en un aspecto clave del control de riesgos en la infraestructura de TI, permitiendo al estudiante comprender cómo aplicar normas, estándares y buenas prácticas para mitigar riesgos, proteger la información y garantizar la continuidad operativa.
      
    .bg-img-contenido.p-4.py-3.rounded-4        
      p.mb-0 El componente formativo está diseñado para capacitar a los profesionales en la administración de la infraestructura de TI, brindando conocimientos sólidos sobre la prevención de riesgos, la aplicación de lineamientos técnicos y normativos, la respuesta ante situaciones imprevistas, la preservación de evidencias, la supervisión de recursos tecnológicos y la protección de la información. Estos conocimientos fortalecen las capacidades del aprendiz para prevenir riesgos, atender incidentes, optimizar los recursos tecnológicos y contribuir a la seguridad, disponibilidad, continuidad operativa y mejora continua de los servicios de TI.

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
