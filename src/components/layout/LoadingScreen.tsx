/**
 * Cycle 47 (animation) — écran de chargement signature Projekta.
 * Demande de Sory du 23 décembre 2026 : « lors du chargement le
 * notre doit etre comme ça, adapter à le notre », référence
 * Dribbble Scorely (logo massif, inversions noir/blanc, déformation
 * liquide, étincelle, lettres qui s'assemblent).
 * Adaptation Projekta, jamais une copie : fond noir profond, les
 * trois formes du logo officiel (chevron vert, chevron blanc sur
 * noir, arc bleu) se dessinent, s'étirent comme un liquide puis se
 * recomposent nettes, une étincelle dégradée vert vers bleu éclate,
 * les lettres PROJEKTA s'assemblent une à une, puis l'écran se lève
 * et révèle le contenu. Logiques Active Theory / Lusion / Rive :
 * moment d'ouverture massif et court, écritures énormes, ressort
 * élastique sur l'étincelle et les lettres.
 * CSS pur, aucun JavaScript : le contenu reste accessible sans JS,
 * l'écran ne bloque jamais les clics (pointer-events none), dure
 * environ 1,3 seconde, et prefers-reduced-motion le supprime.
 */
export function LoadingScreen() {
  const letters = "PROJEKTA".split("");

  return (
    <div aria-hidden="true" className="loader-screen">
      <div className="loader-flash" />
      <div className="loader-center">
        <div className="loader-mark">
          <svg
            viewBox="0 0 200 200"
            className="loader-mark-svg"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="loader-spark-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#4FA764" />
                <stop offset="100%" stopColor="#3D74AC" />
              </linearGradient>
            </defs>
            {/* Chevron vert du logo officiel */}
            <path
              className="loader-stroke loader-stroke-green"
              d="M118 18 L34 100 L118 182"
              fill="none"
              stroke="#4FA764"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Chevron central, blanc sur le fond noir */}
            <path
              className="loader-stroke loader-stroke-white"
              d="M126 18 L88 100 L126 182"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Arc bleu du logo officiel */}
            <path
              className="loader-stroke loader-stroke-blue"
              d="M142 34 A84 84 0 0 1 142 166"
              fill="none"
              stroke="#3D74AC"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Étincelle Projekta, dégradé vert vers bleu */}
            <path
              className="loader-spark"
              d="M168 14 L173 29 L188 34 L173 39 L168 54 L163 39 L148 34 L163 29 Z"
              fill="url(#loader-spark-gradient)"
            />
          </svg>
        </div>
        <p className="loader-wordmark">
          {letters.map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className={`loader-letter loader-letter-${index + 1}`}
            >
              {letter}
            </span>
          ))}
        </p>
        <p className="loader-baseline">
          INNOVATION • TECHNOLOGY • PROJECTS
        </p>
        <span className="loader-rule" />
      </div>
    </div>
  );
}
