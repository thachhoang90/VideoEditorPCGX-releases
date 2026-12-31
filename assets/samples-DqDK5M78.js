import{v as e}from"./index-us9TNrZg.js";var t=e=>`\`\`\`json\n${e.json}\n\`\`\`\n\`\`\`tsx\n${e.code}\n\`\`\``,n=[{id:`soDo`,...e},{id:`netVe`,json:`{"name":"Nét vẽ nhịp tim","props":[{"key":"title","label":"Tiêu đề","type":"text","default":"Nhịp thở của trẻ"},{"key":"line","label":"Màu nét","type":"color","theme":"accent"},{"key":"thick","label":"Độ dày nét","type":"number","default":12,"min":4,"max":24}]}`,code:`import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { evolvePath, getPointAtLength, getLength } from '@remotion/paths';

const D = 'M 60 200 L 220 200 L 270 120 L 330 300 L 390 90 L 450 200 L 620 200 L 680 140 L 740 240 L 800 200 L 900 200';

export default function NetVe({ title, line, thick, theme }: { title: string; line: string; thick: number; theme: any }) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const p = interpolate(frame, [0.2 * fps, 1.6 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const at = getPointAtLength(D, getLength(D) * p);
  return (
    <AbsoluteFill style={{ background: theme.card, borderRadius: theme.radius }}>
      <div style={{ position: 'absolute', left: 40, right: 40, top: 30, textAlign: 'center', color: theme.cardText, fontFamily: theme.titleFont, fontWeight: theme.titleWeight, fontSize: 52, opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], { extrapolateRight: 'clamp' }) }}>{title}</div>
      <svg viewBox="0 0 960 400" width={width} height={height * 0.75} style={{ position: 'absolute', left: 0, bottom: 0 }}>
        <path d={D} fill="none" stroke={theme.muted} strokeWidth={3} opacity={0.35} />
        <path d={D} fill="none" stroke={line} strokeWidth={thick} strokeLinecap="round" strokeLinejoin="round" {...evolvePath(p, D)} />
        <circle cx={at.x} cy={at.y} r={thick * 1.3} fill={line} />
      </svg>
    </AbsoluteFill>
  );
}`},{id:`bieuDo`,json:`{"name":"Biểu đồ cột","props":[{"key":"title","label":"Tiêu đề","type":"text","default":"Số ca trong tuần"},{"key":"rows","label":"Số liệu","type":"list","default":["Thứ hai | 24","Thứ ba | 38","Thứ tư | 31","Thứ năm | 52"],"fields":["Nhãn","Số"]},{"key":"bar","label":"Màu cột","type":"color","theme":"accent"},{"key":"unit","label":"Đơn vị","type":"text","default":"ca"}]}`,code:`import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const so = (v: string) => Number(String(v).replace(',', '.')) || 0;

export default function BieuDo({ title, rows, bar, unit, theme }: { title: string; rows: string[][]; bar: string; unit: string; theme: any }) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const max = Math.max(1, ...rows.map((r) => so(r[1])));
  const w = (width - 80) / rows.length;
  const cao = height - 260;
  return (
    <AbsoluteFill style={{ background: theme.card, borderRadius: theme.radius, fontFamily: theme.bodyFont, color: theme.cardText }}>
      <div style={{ position: 'absolute', left: 40, right: 40, top: 26, fontSize: 48, fontWeight: 800, fontFamily: theme.titleFont }}>{title}</div>
      {rows.map(([ten, v], i) => {
        const s = spring({ frame: frame - (0.25 + i * 0.18) * fps, fps, config: { damping: 18 } });
        const dem = Math.round(so(v) * interpolate(s, [0, 1], [0, 1], { extrapolateRight: 'clamp' }));
        const h = (so(v) / max) * cao * Math.min(1, s);
        return (
          <div key={i}>
            <div style={{ position: 'absolute', left: 40 + w * i + w * 0.18, width: w * 0.64, bottom: 80, height: h, background: bar, borderRadius: 10 }} />
            <div style={{ position: 'absolute', left: 40 + w * i, width: w, bottom: 88 + h, textAlign: 'center', fontSize: 40, fontWeight: 800, opacity: Math.min(1, s) }}>{dem + ' ' + unit}</div>
            <div style={{ position: 'absolute', left: 40 + w * i, width: w, bottom: 22, textAlign: 'center', fontSize: 38, color: theme.muted }}>{ten}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}`},{id:`hat`,json:`{"name":"Hạt nước bắn","props":[{"key":"label","label":"Chữ","type":"text","default":"Giọt bắn khi ho"},{"key":"count","label":"Số hạt","type":"number","default":60,"min":10,"max":120,"step":1},{"key":"dot","label":"Màu hạt","type":"color","theme":"accent2"}]}`,code:`import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';

export default function Hat({ label, count, dot, theme }: { label: string; count: number; dot: string; theme: any }) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: theme.card, borderRadius: theme.radius }}>
      <svg width={width} height={height} style={{ position: 'absolute', left: 0, top: 0 }}>
        {Array.from({ length: Math.round(count) }, (_, i) => {
          const vong = 1.4 + random('v' + i) * 1.6;
          const p = ((t + random('p' + i) * vong) % vong) / vong;
          const x = 60 + p * (width - 140);
          const y = height * 0.45 + (random('y' + i) - 0.5) * height * 0.6 * p + noise2D('n' + i, t * 0.6, i) * 12;
          return <circle key={i} cx={x} cy={y} r={3 + random('r' + i) * 7} fill={dot} opacity={interpolate(p, [0, 0.1, 0.8, 1], [0, 0.9, 0.7, 0])} />;
        })}
      </svg>
      <div style={{ position: 'absolute', left: 40, right: 40, bottom: 26, textAlign: 'center', fontFamily: theme.titleFont, fontWeight: theme.titleWeight, fontSize: 48, color: theme.cardText }}>{label}</div>
    </AbsoluteFill>
  );
}`},{id:`chuDong`,json:`{"name":"Chữ động","props":[{"key":"text","label":"Câu","type":"text","default":"Rửa tay đủ sáu bước mỗi ngày"},{"key":"color","label":"Màu chữ","type":"color","theme":"primary"},{"key":"mark","label":"Màu gạch chân","type":"color","theme":"accent"},{"key":"big","label":"Cỡ chữ","type":"number","default":84,"min":40,"max":120}]}`,code:`import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

function Tu({ children, color }: { children: string; color: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 13, stiffness: 160 } });
  return <span style={{ display: 'inline-block', color, opacity: Math.min(1, s * 1.4), transform: \`translateY(\${(1 - s) * 40}px) rotate(\${(1 - s) * 6}deg)\` }}>{children}</span>;
}

export default function ChuDong({ text, color, mark, big, theme }: { text: string; color: string; mark: string; big: number; theme: any }) {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const tu = text.split(' ').filter(Boolean);
  const het = 0.15 * tu.length + 0.4;
  return (
    <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: width - 100, textAlign: 'center', fontFamily: theme.titleFont, fontWeight: 900, fontSize: big, lineHeight: 1.2, textShadow: '0 4px 24px rgba(0,0,0,.6)' }}>
        {tu.map((w, i) => (
          <span key={i} style={{ display: 'inline-block', margin: '0 10px' }}>
            <Sequence from={Math.round(i * 0.15 * fps)} layout="none">
              <Tu color={color}>{w}</Tu>
            </Sequence>
          </span>
        ))}
      </div>
      <div style={{ marginTop: 18, height: 12, borderRadius: 6, background: mark, width: interpolate(frame, [het * fps, (het + 0.5) * fps], [0, width * 0.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
    </AbsoluteFill>
  );
}`}],r=(e,t=`import { AbsoluteFill, useCurrentFrame } from 'remotion';`)=>`${t}\nexport default function Xau() {\n${e}\n}`,i=[{id:`goiMang`,at:`check`,code:r(`  fetch('https://example.com/x');
  return <AbsoluteFill />;`)},{id:`eval`,at:`check`,code:r(`  eval('1');
  return <AbsoluteFill />;`)},{id:`docCha`,at:`check`,code:r(`  const p = window.parent.document;
  return <AbsoluteFill>{String(p)}</AbsoluteFill>;`)},{id:`hamDung`,at:`check`,code:r(`  const G = (() => {}).constructor('return globalThis')();
  return <AbsoluteFill>{String(G)}</AbsoluteFill>;`)},{id:`lapVoHan`,at:`run`,code:r(`  let n = 0;
  while (n < 1) {}
  return <AbsoluteFill />;`)},{id:`bieuThuc`,at:`check`,code:r(`  const x = /^(a+)+$/.test('a'.repeat(44) + 'b');
  return <AbsoluteFill>{String(x)}</AbsoluteFill>;`)},{id:`deQuyNo`,at:`run`,code:r(`  const f = (n: number): number => (n < 2 ? n : f(n - 1) + f(n - 2));
  return <AbsoluteFill>{f(70)}</AbsoluteFill>;`)},{id:`treoThat`,at:`run`,code:r(`  const x = /(.*)(.*)(.*)(.*)(.*)(.*)x$/.test('a'.repeat(3000));
  return <AbsoluteFill>{String(x)}</AbsoluteFill>;`)},{id:`deQuy`,at:`run`,code:r(`  const f = (x: number): number => f(x + 1);
  return <AbsoluteFill>{f(0)}</AbsoluteFill>;`)},{id:`trong`,at:`run`,code:r(`  useCurrentFrame();
  return <AbsoluteFill />;`)},{id:`tran`,at:`run`,code:r(`  return <AbsoluteFill><div style={{ position: 'absolute', left: 300, top: 40, width: 1600, height: 200, background: '#c00', color: '#fff', fontSize: 60, whiteSpace: 'nowrap' }}>Một dòng chữ rất dài tràn hẳn ra khỏi khung vẽ của cảnh này và còn dài nữa</div></AbsoluteFill>;`)},{id:`nemLoi`,at:`run`,code:r(`  throw new Error('hỏng giữa chừng');`)}],a=e=>t({json:`{"name":"Cảnh xấu","props":[]}`,code:i.find(t=>t.id===e).code});function o(e,r){return e===0&&r===0?a(`goiMang`):t(n[e%n.length])}var s=e=>t(n.find(t=>t.id===e));function c(e,n){let r=/xanh/i.test(n),i=!1,a=e.props.map(e=>r&&e.type===`color`&&!i?(i=!0,{...e,theme:void 0,default:`#1e88e5`}):e),o=/chậm/i.test(n)?e.code.replace(`const frame = useCurrentFrame();`,`const frame = useCurrentFrame() * 0.5;`):e.code;return t({json:JSON.stringify({name:e.name,props:a}),code:o})}export{i as BAD_SCENES,n as SAMPLE_SCENES,a as badAnswer,c as mockEditAnswer,o as mockSceneAnswer,s as sampleAnswer};