<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Implementación de TI y centro de datos.',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> verificar tu comprensión de la infraestructura tecnológica, los centros de datos, el mantenimiento, las redes convergentes y la informática forense.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Qué propósito cumple el esquema organizativo de la infraestructura de TI?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Eliminar los controles de operación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Articular recursos, responsabilidades y procesos técnicos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Separar los equipos de los servicios que soportan.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sustituir los procedimientos por inventarios.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Reconoces que la organización facilita la coordinación de recursos y actividades.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 2,
          texto:
            '¿Cuál dispositivo pertenece a la infraestructura física y de soporte?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Enrutador.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Servidor físico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Conmutador.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sistema de alimentación ininterrumpida (UPS).',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Identificas la UPS como parte del soporte eléctrico.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 3,
          texto: '¿Cuál es la función principal de una red de datos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Intercambiar información entre dispositivos conectados.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Regular la temperatura de los servidores.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Proporcionar energía de contingencia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Almacenar repuestos de equipos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Comprendes que la red facilita la comunicación entre dispositivos.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 4,
          texto: '¿Cuántas capas comprende el modelo de referencia OSI?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cuatro.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cinco.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Siete.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Seis.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Reconoces la estructura de siete capas del modelo OSI.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 5,
          texto:
            '¿Qué capa del modelo OSI se relaciona con las características físicas de los medios de transmisión?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sesión.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Física.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Presentación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Aplicación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Identificas la capa física como la asociada a los medios de transmisión.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 6,
          texto:
            '¿Qué actividad corresponde a la función principal de un centro de datos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Fabricar dispositivos electrónicos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Distribuir exclusivamente energía eléctrica.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Procesar, almacenar y transmitir información para prestar servicios.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Administrar únicamente el mobiliario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Reconoces que el centro de datos soporta servicios tecnológicos.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 7,
          texto:
            '¿Qué variables deben supervisarse para conservar las condiciones ambientales del centro de datos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Temperatura y humedad.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Cantidad de usuarios y licencias.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Direcciones IP y nombres de dominio.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Número de solicitudes y tiempos de atención.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Identificas variables ambientales relevantes para la operación.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 8,
          texto:
            '¿Qué medida facilita recuperar información después de una falla?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aumentar el número de terminales IP.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cambiar la ubicación de los gabinetes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Actualizar el inventario de mobiliario.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Realizar copias de seguridad internas y externas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Comprendes la importancia del respaldo para recuperar información.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 9,
          texto:
            'Un técnico inspecciona equipos periódicamente según un cronograma. ¿Qué mantenimiento realiza?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Correctivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Preventivo.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Predictivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'De emergencia.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Distingues el mantenimiento preventivo por su programación periódica.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 10,
          texto:
            'Un servidor presenta una avería y requiere reparación. ¿Qué mantenimiento corresponde?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Correctivo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Preventivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Predictivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'De inspección programada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Identificas el mantenimiento correctivo como respuesta a una falla existente.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 11,
          texto:
            '¿Qué tipo de mantenimiento utiliza el seguimiento de variables para anticipar anomalías?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Correctivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'De emergencia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Preventivo basado únicamente en fechas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Predictivo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Reconoces que el mantenimiento predictivo busca anticipar fallas.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 12,
          texto:
            '¿Qué marco de buenas prácticas orienta la gestión de servicios de TI?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'OSI.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'MPLS.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'ITIL.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'VoIP.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Reconoces el aporte de ITIL a la gestión de servicios tecnológicos.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 13,
          texto: '¿Qué se debe considerar al priorizar un ticket de servicio?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo la antigüedad del equipo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Criticidad, impacto, urgencia y tiempos de respuesta.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Únicamente el orden de llegada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La marca del dispositivo afectado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Identificas los criterios que orientan la prioridad de atención.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 14,
          texto:
            'Después de reparar un equipo, ¿qué etapa permite comprobar la efectividad de la intervención?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Verificación del servicio.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Registro de la solicitud.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Recepción y clasificación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Asignación del responsable.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Comprendes que debes validar el funcionamiento antes del cierre.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 15,
          texto:
            '¿Para qué se aplican normas y estándares en los centros de datos?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Eliminar los registros de mantenimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Reemplazar los sistemas de protección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Evitar la supervisión de los servicios.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Orientar el diseño, operación y mantenimiento seguros y confiables.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Reconoces que los criterios técnicos favorecen la seguridad y continuidad.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 16,
          texto: '¿Qué caracteriza a una red convergente?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Utiliza una red exclusiva para cada servicio.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Transporta únicamente llamadas analógicas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Integra voz, datos y video en una misma infraestructura.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Excluye el tráfico multimedia.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Identificas la integración de servicios como característica de la convergencia.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 17,
          texto:
            'Durante una llamada IP, algunos paquetes enviados nunca llegan al receptor. ¿Qué fenómeno ocurre?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Retardo de propagación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Pérdida de paquetes.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Variación del retardo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Compresión de datos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Distingues la pérdida de paquetes de otros problemas de transmisión.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 18,
          texto:
            'Si los paquetes llegan al receptor con intervalos irregulares, ¿qué fenómeno se presenta?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Variación en el retardo (jitter).',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Pérdida total de paquetes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Retardo constante.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Aumento del ancho de banda.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Reconoces el jitter como variación en los tiempos de llegada.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 19,
          texto:
            '¿Qué mecanismo ayuda a priorizar el tráfico de voz frente a otros servicios de red?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Copia de seguridad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Control de acceso físico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Inventario de activos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Calidad de servicio (QoS).',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Comprendes que la QoS permite gestionar y priorizar el tráfico.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
        {
          id: 20,
          texto:
            '¿Cuál es la finalidad de la informática forense ante un incidente de seguridad?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Eliminar los registros asociados al incidente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Aumentar la capacidad eléctrica del centro de datos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Recopilar, analizar y presentar información como evidencia digital.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Sustituir la investigación por una suposición.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Has acertado! Reconoces la finalidad probatoria de la recopilación y análisis de evidencias digitales.',
          mensaje_incorrecto:
            'Tu respuesta no es correcta. Revisa el tema correspondiente y vuelve a intentarlo.',
        },
      ],
      mensaje_final_aprobado:
        '¡Excelente! Has demostrado que comprendes los fundamentos de la infraestructura de TI, los centros de datos, el mantenimiento, las redes convergentes y la informática forense. Continúa aplicando estos conocimientos.',
      mensaje_final_reprobado:
        'Revisa los temas del componente formativo, identifica tus oportunidades de mejora y vuelve a realizar la actividad.',
    },
  }),
}
</script>
