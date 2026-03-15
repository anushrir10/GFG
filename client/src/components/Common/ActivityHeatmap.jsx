import React from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import { Tooltip } from 'react-tooltip';

const ActivityHeatmap = ({ activities }) => {
  const today = new Date();
  const yearAgo = new Date();
  yearAgo.setFullYear(today.getFullYear() - 1);

  // Transform activityLog into the format required by react-calendar-heatmap
  // [{ date: '2026-03-12', count: 1 }, ...]
  const heatmapData = activities.reduce((acc, curr) => {
    const dateStr = new Date(curr.date).toISOString().split('T')[0];
    const existing = acc.find(d => d.date === dateStr);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ date: dateStr, count: 1 });
    }
    return acc;
  }, []);

  return (
    <div className="bg-[#1e1e1e] border border-[#333] p-6 rounded-xl overflow-hidden">
      <h3 className="text-xl font-bold text-white mb-4">Coding Activity</h3>
      <div className="activity-heatmap-container">
        <CalendarHeatmap
          startDate={yearAgo}
          endDate={today}
          values={heatmapData}
          classForValue={(value) => {
            if (!value) return 'color-empty';
            if (value.count >= 4) return 'color-scale-4';
            if (value.count >= 3) return 'color-scale-3';
            if (value.count >= 2) return 'color-scale-2';
            return 'color-scale-1';
          }}
          tooltipDataAttrs={value => {
            return {
              'data-tooltip-id': 'heatmap-tooltip',
              'data-tooltip-content': value.date ? `${value.date}: ${value.count} activities` : 'No activity',
            };
          }}
        />
        <Tooltip id="heatmap-tooltip" />
      </div>
      <style>{`
        .react-calendar-heatmap .color-empty { fill: #1a1a1a; }
        .react-calendar-heatmap .color-scale-1 { fill: #0e4429; }
        .react-calendar-heatmap .color-scale-2 { fill: #006d32; }
        .react-calendar-heatmap .color-scale-3 { fill: #26a641; }
        .react-calendar-heatmap .color-scale-4 { fill: #39d353; }
        .react-calendar-heatmap rect { rx: 2; ry: 2; }
      `}</style>
    </div>
  );
};

export default ActivityHeatmap;
