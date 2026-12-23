/**
 * The single illustration style for the home page: thin neutral line work with
 * one red step. Each variant draws that product's (or team's) own workflow.
 */
const Node = ({ x, y, w = 76, label, hot = false }) => (
  <g className={hot ? 'line-diagram-hot' : undefined}>
    <rect x={x - w / 2} y={y - 16} width={w} height={32} rx={8} />
    <text x={x} y={y + 4}>{label}</text>
  </g>
);

const Doc = ({ x, y, hot = false }) => (
  <g className={hot ? 'line-diagram-hot' : undefined}>
    <path d={`M${x} ${y}h24l10 10v34h-34z M${x + 24} ${y}v10h10 M${x + 7} ${y + 20}h20 M${x + 7} ${y + 28}h20 M${x + 7} ${y + 36}h12`} />
  </g>
);

const VARIANTS = {
  // ALITA: a loop, where a changed screen is healed and run again.
  alita: (
    <>
      <path d="M126 52 C170 30 225 45 238 80 M232 116 C215 160 150 172 112 148 M76 128 C55 95 62 70 80 60" />
      <path d="M232 72 l6 9 6-9 M122 146 l-11 2 5 10 M72 68 l9-9 -12-3" />
      <Node x={102} y={52} label="Author" />
      <Node x={238} y={98} label="Run" />
      <Node x={92} y={140} label="Heal" hot />
    </>
  ),
  // Beacon: an unbroken chain of custody across four handoffs.
  beacon: (
    <>
      <path d="M60 46H230A28 28 0 0 1 230 102H90A28 28 0 0 0 90 158H250" />
      <Node x={70} y={46} label="Collect" w={84} />
      <Node x={222} y={46} label="Make" w={84} />
      <Node x={150} y={102} label="Ship" w={84} />
      <Node x={238} y={158} label="Infuse" w={84} hot />
    </>
  ),
  // UtiliQ: a ticket goes into an isolated workspace and comes out as a change.
  utiliq: (
    <>
      <rect className="line-diagram-zone" x={86} y={34} width={148} height={132} rx={14} />
      <text x={160} y={56}>Sandbox</text>
      <path d="M62 100H108 M212 100H258 M160 98v-2 M160 116v12" />
      <Node x={42} y={100} w={68} label="Ticket" />
      <Node x={160} y={82} w={104} label="Write code" />
      <Node x={160} y={144} w={104} label="Run tests" />
      <path d="M160 98v30" />
      <Node x={278} y={100} w={68} label="Change" hot />
    </>
  ),
  // LISA: every answer traces back to the documents in one matter.
  lisa: (
    <>
      <rect className="line-diagram-zone" x={20} y={24} width={98} height={152} rx={14} />
      <Doc x={52} y={38} />
      <Doc x={52} y={108} />
      <path d="M86 62C140 62 130 100 180 100 M86 132C140 132 130 100 180 100 M236 100h20" />
      <Node x={210} y={100} w={60} label="LISA" hot />
      <Doc x={262} y={74} />
      <text x={69} y={194}>Case vault</text>
      <text x={279} y={146}>Draft</text>
    </>
  ),
  software: (
    <>
      <path d="M118 44C160 44 160 100 196 100 M118 100H196 M118 156C160 156 160 100 196 100" />
      <Node x={76} y={44} w={84} label="Tickets" />
      <Node x={76} y={100} w={84} label="Scripts" />
      <Node x={76} y={156} w={84} label="Tools" />
      <Node x={240} y={100} w={88} label="Approval" hot />
    </>
  ),
  qa: (
    <>
      <path d="M96 62H224 M250 80v40 M224 138H96 M70 120V80" />
      <path d="M216 56l8 6-8 6 M244 112l6 8 6-8 M104 132l-8 6 8 6 M64 88l6-8 6 8" />
      <Node x={70} y={62} label="Change" />
      <Node x={250} y={62} label="Break" hot />
      <Node x={250} y={138} label="Repair" />
      <Node x={70} y={138} label="Rerun" />
    </>
  ),
  legal: (
    <>
      <Doc x={34} y={50} />
      <Doc x={80} y={74} />
      <Doc x={126} y={98} hot />
      <path d="M164 120H214" />
      <Node x={250} y={120} w={72} label="Answer" hot />
    </>
  ),
  operations: (
    <>
      <path d="M44 100H276" />
      <Node x={56} y={100} label="Triage" />
      <Node x={160} y={100} label="Review" hot />
      <Node x={264} y={100} label="Update" />
      <path d="M160 116v34H56v-34" />
      <text x={108} y={168}>follow up</text>
    </>
  ),
};

const LineDiagram = ({ variant, label, className = '' }) => (
  <svg
    className={`line-diagram ${className}`.trim()}
    viewBox="0 0 320 200"
    role="img"
    aria-label={label}
  >
    {VARIANTS[variant]}
  </svg>
);

export default LineDiagram;
