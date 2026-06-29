export interface Prediction {
  date: string
  year: number
  figure: string
  role: string
  company: string
  quote: string
  context: string
  reality: string
  image: string
  color: string
}

export const timelineEvents: Prediction[] = [
  {
    date: "Noviembre 2022",
    year: 2022,
    figure: "Sam Altman",
    role: "CEO",
    company: "OpenAI",
    quote: "La IA será la mejor herramienta para aumentar la productividad humana, redefiniendo muchas profesiones.",
    context: "Lanzamiento de ChatGPT el 30 de noviembre de 2022. Altman insinuó que el código escrito por humanos sería reemplazado progresivamente.",
    reality: "Las ofertas de empleo para desarrolladores se duplicaron en 2023. Stack Overflow reportó un incremento del 30% en tráfico de preguntas nuevas de programación. Los programadores adoptaron ChatGPT como asistente, no como reemplazo.",
    image: "sam-altman",
    color: "#10a37f"
  },
  {
    date: "Marzo 2023",
    year: 2023,
    figure: "Emad Mostaque",
    role: "CEO",
    company: "Stability AI",
    quote: "Ya no habrá programadores humanos en 5 años.",
    context: "Entrevista con '60 Minutes Australia'. Mostaque afirmó que la IA generativa eliminaría la necesidad de desarrolladores humanos a corto plazo.",
    reality: "Stability AI casi quiebra meses después. Para 2025, la empresa redujo un 80% de su personal mientras el número de desarrolladores en Github superó los 100 millones. El código generado por IA aún representa menos del 5% del código en producción.",
    image: "emad-mostaque",
    color: "#8b5cf6"
  },
  {
    date: "Abril 2023",
    year: 2023,
    figure: "Elon Musk",
    role: "CEO",
    company: "Tesla / xAI",
    quote: "En algún momento desaparecerá el trabajo. La programación tal como la conocemos dejará de existir.",
    context: "Musk impulsó la creación de xAI (julio 2023) compitiendo directamente con OpenAI y Google. Necesitaba generar expectativa para atraer inversión.",
    reality: "Meses después, xAI contrató a decenas de ingenieros de Tesla y Google. La empresa de Elon sigue compitiendo ferozmente por talento en IA pagando salarios de más de $1M anuales a desarrolladores de machine learning.",
    image: "elon-musk",
    color: "#1d9bf0"
  },
  {
    date: "Mayo 2023",
    year: 2023,
    figure: "Sundar Pichai",
    role: "CEO",
    company: "Google / Alphabet",
    quote: "En el futuro, cualquiera podrá programar. La IA permitirá crear software sin saber código.",
    context: "Google I/O 2023. Pichai anunció múltiples productos de IA generativa compitiendo con ChatGPT, incluyendo Bard y mejoras en Google Cloud.",
    reality: "Google despidió a más de 12,000 empleados (enero 2023) pero continuó contratando desarrolladores senior de manera agresiva. El chatbot Bard de Google fue criticado por errores y Google perdió $100B en valor de mercado. Los programadores siguen siendo el rol más demandado en Google.",
    image: "sundar-pichai",
    color: "#4285f4"
  },
  {
    date: "Julio 2023",
    year: 2023,
    figure: "Mark Zuckerberg",
    role: "CEO",
    company: "Meta",
    quote: "La IA hará que los programadores de nivel medio ya no sean necesarios. La inteligencia artificial codificará por ellos.",
    context: "Zuckerberg anunciaba sus planes de IA generativa para productos Meta (WhatsApp, Instagram, Facebook) y perdía miles de millones en Reality Labs.",
    reality: "Meta contrató récord de 10,000 ingenieros en 2023 y 2024. Los salarios para desarrolladores en Meta subieron un 15% interanual. Los programadores de nivel medio pivotaron a IA, y la demanda de developers se mantuvo. Para 2025, Meta seguía siendo el segundo empleador tech más grande del mundo.",
    image: "mark-zuckerberg",
    color: "#0866ff"
  },
  {
    date: "Octubre 2023",
    year: 2023,
    figure: "Mustafa Suleyman",
    role: "Co-fundador / Director de IA",
    company: "DeepMind / Microsoft AI",
    quote: "Estamos en los últimos años de la programación tradicional. La IA interactive accomplirá lo que los programadores hacen hoy.",
    context: "Suleyman (co-fundador de DeepMind, vendida a Google) se unió a Microsoft para liderar su división de IA. Buscaba posicionar a Microsoft Copilot como el estándar en desarrollo.",
    reality: "Un año después, Inflection AI (su startup) fue absorbida por Microsoft. GitHub Copilot, aunque popular, aún genera código que los desarrolladores revisan y modifican. Los ingresos de Microsoft por herramientas para desarrolladores (GitHub + VS Code) crecieron un 40% interanual, impulsados por más programadores usando sus herramientas.",
    image: "mustafa-suleyman",
    color: "#00a4ef"
  },
  {
    date: "Febrero 2024",
    year: 2024,
    figure: "Jensen Huang",
    role: "CEO",
    company: "NVIDIA",
    quote: "No deberían aprender a programar. La IA se encargará de eso con solo hablarlo. La programación como habilidad humana es obsoleta.",
    context: "World Government Summit 2024 en Dubái. Huang afirmó que los niños deberían aprender biología o manufactura, no código, porque la IA lo hará todo.",
    reality: "NVIDIA vendió sus GPUs por $80B+ en 2024, todas usadas... para programar y entrenar modelos de IA que programan. Irónicamente, NVIDIA contrató a miles de ingenieros de software ese mismo año y abrió centros de I+D en todo el mundo. Los salarios de software engineers en NVIDIA subieron un 20%. Huang usaba sus declaraciones para vender más hardware de IA.",
    image: "jensen-huang",
    color: "#76b900"
  },
  {
    date: "Agosto 2024",
    year: 2024,
    figure: "Matt Garman",
    role: "CEO",
    company: "AWS",
    quote: "En uno o dos años, la mayoría del desarrollo de software será hecho por IA. Los programadores cambiarán de rol o desaparecerán.",
    context: "Town hall interno de AWS filtrado a la prensa. Garman afirmó que la IA cambiaría fundamentalmente el rol de los desarrolladores en AWS.",
    reality: "AWS continúa contratando developers agresivamente. Amazon reportó que el 80% de sus desarrolladores usa asistentes de IA como CodeWhisperer, pero todos los proyectos críticos siguen siendo revisados por humanos. Para 2025, AWS tiene más de 25,000 vacantes de ingeniería abiertas. La declaración fue vista como una estrategia para vender Amazon Q (su asistente de IA para developers).",
    image: "matt-garman",
    color: "#ff9900"
  },
  {
    date: "Septiembre 2024",
    year: 2024,
    figure: "Satya Nadella",
    role: "CEO",
    company: "Microsoft",
    quote: "Estamos asistiendo al fin del software como industria tradicional. Toda frontera entre 'programador' y 'usuario' se desvanece.",
    context: "Conferencia Microsoft Ignite 2024. Nadella promocionaba Microsoft Copilot y Azure AI, su oferta de IA empresarial que compite con AWS y Google Cloud.",
    reality: "Microsoft reportó el trimestre más lucrativo de su historia (2024) impulsado por Azure AI, cuyos clientes son desarrolladores. GitHub pasó de 100M a 150M+ desarrolladores en menos de 2 años. Las suscripciones GitHub Copilot crecieron, pero los desarrolladores humanos son quienes deciden comprarlo. Las declaraciones de Nadella buscaban impulsar la adopción de Azure.",
    image: "satya-nadella",
    color: "#00bcf2"
  },
  {
    date: "Enero 2025",
    year: 2025,
    figure: "Dario Amodei",
    role: "CEO",
    company: "Anthropic",
    quote: "Estamos a un paso de tener IA que escriba código mejor que cualquier humano. El rol del programador cambiará para siempre.",
    context: "Anuncio de Claude 3.5 Sonnet y nuevas capacidades de codificación. Amodei buscaba posicionar a Anthropic como el competidor más fuerte de OpenAI y Google en IA.",
    reality: "A pesar de Claude siendo usado por developers, Anthropic contrató más ingenieros humanos que cualquier otro departamento. La startup de IA pasó de 200 a 2,000+ empleados, en su mayoría programadores. El mercado laboral tech en EE.UU. agregó 350,000+ empleos en 2024, con software developers creciendo un 12%. Las predicciones de Amodei servían para atraer inversión que valoró Anthropic en $60B+.",
    image: "dario-amodei",
    color: "#6b4ce6"
  }
]
