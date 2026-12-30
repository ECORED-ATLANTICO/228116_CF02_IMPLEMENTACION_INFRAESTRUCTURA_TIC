<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5

    img(data-aos="fade-up")(src="@/assets/curso/sintesis-1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4.mb-3(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 El componente formativo Estándares y normas asociados a infraestructura TI ha permitido al aprendiz fortalecer sus conocimientos sobre la gestión del riesgo informático, los indicadores y métricas de calidad, los manuales, procedimientos, políticas y normativas. Se abordaron los componentes y etapas de los planes de contingencia, así como los procedimientos de cadena de custodia, los tipos de evidencias digitales y los mecanismos para su protección y preservación.

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/sinte-2.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Finalmente, se estudiaron las funciones, actividades y herramientas para la administración y el monitoreo de redes y recursos tecnológicos. Asimismo, se reconocieron las técnicas y buenas prácticas de respaldo y recuperación de información. Estos conocimientos fortalecen las capacidades del aprendiz para prevenir riesgos, atender incidentes, optimizar los recursos tecnológicos y contribuir a la seguridad, disponibilidad, continuidad operativa y mejora continua de los servicios de TI. 

    .row.justify-content-center
      .col-lg-12
        figure
          img.mb-5(src="@/assets/curso/sintesis.svg", alt="La figura presenta un esquema jerárquico que organiza los contenidos del componente formativo en cinco ejes temáticos. Estos integran aspectos relacionados con la prevención de riesgos, la aplicación de lineamientos técnicos y normativos, la respuesta ante situaciones imprevistas, la preservación de evidencias, la supervisión de recursos tecnológicos y la protección de la información, contribuyendo al fortalecimiento de la seguridad y la continuidad de los servicios de TI.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
