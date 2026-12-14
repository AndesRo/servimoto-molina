// Partes de la motocicleta para la sección interactiva "Conoce tu moto".
// Contenido GENERAL y orientativo (no es un diagnóstico). Edita aquí textos, fallas y mensajes de WhatsApp.
// "issues" son señales comunes que el cliente puede notar; la revisión siempre se hace en el taller.
import { business } from './business.js'

export const parts = [
    {
        id: 'neumaticos',
        name: 'Neumáticos',
        does: 'Son el único contacto de la moto con el suelo. De ellos depende el agarre, la frenada y la estabilidad.',
        issues: [
            'Dibujo gastado o neumático liso',
            'Desgaste parejo solo en el centro o en un costado',
            'Pérdida lenta de aire o pinchazos',
            'Grietas en los costados por el paso del tiempo',
            'Vibración o balanceo al avanzar',
        ],
        message: 'Hola, quisiera consultar por una revisión de neumáticos de mi moto.',
    },
    {
        id: 'frenos',
        name: 'Frenos',
        does: 'Pastillas, discos, pinzas y líquido de frenos. Son el sistema de seguridad más importante de la moto.',
        issues: [
            'Chirrido o ruido metálico al frenar',
            'Palanca o pedal blando, o que llega hasta el fondo',
            'La moto vibra o se desvía al frenar',
            'Frenada más larga de lo habitual',
            'Olor a quemado o disco muy caliente',
        ],
        message: 'Hola, quisiera consultar por una revisión de frenos de mi moto.',
    },
    {
        id: 'suspension',
        name: 'Suspensión',
        does: 'Horquilla delantera y amortiguador trasero. Absorben los baches y mantienen la moto estable y cómoda.',
        issues: [
            'Aceite en los barrales de la horquilla',
            'La moto rebota en exceso después de un bache',
            'Se hunde demasiado al frenar',
            'Golpes o ruidos al pasar por irregularidades',
            'Manejo inestable o poco preciso',
        ],
        message: 'Hola, quisiera consultar por una revisión de la suspensión de mi moto.',
    },
    {
        id: 'motor',
        name: 'Motor',
        does: 'Es el corazón de la moto: genera la potencia. Necesita aceite limpio, buena refrigeración y mantenciones al día.',
        issues: [
            'Pérdida de potencia o tirones',
            'Sobrecalentamiento',
            'Ruidos metálicos o golpeteos',
            'Consumo de aceite o humo anormal',
            'Se apaga sola o le cuesta encender',
        ],
        message: 'Hola, quisiera consultar por una revisión del motor de mi moto.',
    },
    {
        id: 'transmision',
        name: 'Cadena y piñón',
        does: 'Transmiten la fuerza del motor a la rueda trasera. Requieren limpieza, lubricación y tensión correcta.',
        issues: [
            'Cadena seca, oxidada o con eslabones duros',
            'Holgura excesiva o cadena muy tensa',
            'Piñón y corona con dientes desgastados',
            'Ruido de cadena al acelerar',
            'Saltos o tirones al partir',
        ],
        message: 'Hola, quisiera consultar por una revisión de la cadena y transmisión de mi moto.',
    },
    {
        id: 'electrico',
        name: 'Batería y sistema eléctrico',
        does: 'Batería, regulador, fusibles y cableado. Alimentan el arranque, las luces y los instrumentos.',
        issues: [
            'No arranca o solo hace “clic” al partir',
            'La batería se descarga sola',
            'Luces débiles o que parpadean',
            'Fusibles que se queman seguido',
            'Indicadores o tablero que fallan',
        ],
        message: business.messages.electrical,
    },
    {
        id: 'luces',
        name: 'Luces',
        does: 'Faro, luz de freno e intermitentes. Te permiten ver y que te vean; también son parte de la revisión técnica.',
        issues: [
            'Ampolleta quemada o luz muy tenue',
            'Intermitentes que parpadean muy rápido',
            'La luz de freno no enciende',
            'Humedad dentro del faro',
            'Luces que se apagan al pasar un bache',
        ],
        message: 'Hola, quisiera consultar por un problema con las luces de mi moto.',
    },
    {
        id: 'escape',
        name: 'Escape',
        does: 'Conduce los gases del motor y reduce el ruido. Un escape en mal estado afecta el rendimiento.',
        issues: [
            'Ruido más fuerte de lo normal',
            'Humo negro, blanco o azulado',
            'Olor a gases o fugas en las uniones',
            'Pérdida de potencia',
            'Óxido, golpes o soportes sueltos',
        ],
        message: 'Hola, quisiera consultar por una revisión del escape de mi moto.',
    },
    {
        id: 'admision',
        name: 'Filtro de aire y alimentación',
        does: 'El filtro limpia el aire que respira el motor y el sistema de alimentación lo mezcla con combustible.',
        issues: [
            'Filtro sucio u obstruido',
            'Mayor consumo de combustible',
            'Tirones al acelerar',
            'Ralentí inestable',
            'Dificultad para partir en frío',
        ],
        message: 'Hola, quisiera consultar por una mantención del filtro de aire y la alimentación de mi moto.',
    },
    {
        id: 'controles',
        name: 'Manubrio y controles',
        does: 'Acelerador, embrague, manetas y cables. Es todo lo que usas para manejar la moto.',
        issues: [
            'Embrague duro, o que patina',
            'Cables trabados o con holgura',
            'Acelerador que queda pegado o con juego',
            'Manubrio con juego o vibración',
            'Mandos que no responden bien',
        ],
        message: 'Hola, quisiera consultar por una revisión del manubrio y los controles de mi moto.',
    },
]