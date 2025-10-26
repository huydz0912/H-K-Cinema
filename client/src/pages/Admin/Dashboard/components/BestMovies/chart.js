// client/src/pages/Admin/Dashboard/components/BestMovies/chart.js
import palette from '../../../../../theme/palette';

export const options = {
  responsive: true,
  maintainAspectRatio: false,
  animation: false,
  layout: {
    padding: { top: 10, bottom: 20, left: 10, right: 10 }
  },
  legend: {
    display: true,
    labels: {
      fontColor: palette.text.secondary,
      fontSize: 11,
      fontStyle: 'bold'
    }
  },
  tooltips: {
    enabled: true,
    mode: 'index',
    intersect: false,
    backgroundColor: '#1e1e1e',
    titleFontColor: '#fff',
    bodyFontColor: '#ddd',
    borderColor: '#555',
    borderWidth: 1,
    titleFontSize: 13,
    bodyFontSize: 12,
    xPadding: 10,
    yPadding: 10,
    cornerRadius: 6,
    callbacks: {
      // ✅ Tooltip hiển thị rõ ràng: tên phim + số vé
      title: function(tooltipItems, data) {
        const idx = tooltipItems[0].index;
        return data.labels[idx];
      },
      label: function(tooltipItem) {
        return `🎟 Tickets Sold: ${tooltipItem.yLabel}`;
      }
    }
  },
  scales: {
    xAxes: [
      {
        gridLines: { display: false },
        ticks: {
          fontColor: palette.text.secondary,
          fontSize: 10,
          maxRotation: 45,
          minRotation: 0,
          autoSkip: false,
          padding: 8,
          callback: function(value) {
            const maxLen = 20;
            return value && value.length > maxLen
              ? value.substring(0, maxLen) + '…'
              : value;
          }
        }
      }
    ],
    yAxes: [
      {
        gridLines: {
          color: '#555', // ✅ Màu vạch chia mềm hơn, dễ nhìn hơn
          borderDash: [4, 4],
          drawBorder: false
        },
        ticks: {
          beginAtZero: true, // ✅ luôn từ 0
          min: 0, // ✅ ép mốc 0
          stepSize: 1, // ✅ vạch chia số nguyên
          fontColor: '#cccccc', // ✅ màu sáng hơn cho dễ đọc
          fontSize: 11, // ✅ to hơn một chút cho dễ nhìn
          fontStyle: 'bold', // ✅ đậm rõ
          callback: function(value) {
            return Number.isInteger(value) ? value.toString() : '';
          }
        }
      }
    ]
  },
  elements: {
    rectangle: {
      borderSkipped: 'bottom'
    }
  }
};
