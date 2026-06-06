const BarChart = ({ data = [], width = 400, height = 200, barColor = '#2563eb' }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  const padding = 12;
  const innerWidth = width - padding * 2;
  const barWidth = innerWidth / data.length - 8;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {data.map((d, i) => {
        const x = padding + i * (barWidth + 8);
        const barHeight = (d.value / max) * (height - padding * 2);
        const y = height - padding - barHeight;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barWidth} height={barHeight} rx={6} fill={d.color || barColor} />
            <text x={x + barWidth / 2} y={height - 4} fontSize={10} textAnchor="middle" fill="#334155">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

export default BarChart;
