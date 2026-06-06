const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
};

const describeArc = (cx, cy, radius, startAngle, endAngle) => {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  const d = [`M ${cx} ${cy}`, `L ${start.x} ${start.y}`, `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`, 'Z'].join(' ');
  return d;
};

const PieChart = ({ data = [], size = 240 }) => {
  const total = data.reduce((s, item) => s + item.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 2;
  const segments = data.reduce((nextSegments, seg) => {
    const start = nextSegments.at(-1)?.end ?? 0;
    const sweep = (seg.value / total) * 360;
    return [...nextSegments, { ...seg, start, end: start + sweep }];
  }, []);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {segments.map((seg, idx) => {
        const d = describeArc(cx, cy, radius, seg.start, seg.end);
        return <path key={idx} d={d} fill={seg.color} stroke="rgba(255,255,255,0.3)" strokeWidth={1} />;
      })}
    </svg>
  );
};

export default PieChart;
