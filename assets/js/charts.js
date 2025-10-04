var options = {
  series: [{
    name: 'Bookings',
    type: 'column',
    data: [320, 350, 400, 300, 450, 480, 520, 580] // عدد الحجوزات بالآلاف
  }, {
    name: 'Occupancy Rate',
    type: 'column',
    data: [75, 78, 82, 70, 85, 87, 90, 92] // نسبة الإشغال %
  }, {
    name: 'Revenue',
    type: 'line',
    data: [1500, 1650, 1800, 1400, 2000, 2200, 2500, 2800] // الإيرادات بالألف دولار
  }],
  chart: {
    height: 350,
    type: 'line',
    stacked: false
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    width: [1, 1, 4]
  },
  title: {
    text: '',
    align: 'center'
  },
  xaxis: {
    categories: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  },
  yaxis: [
    {
      seriesName: 'Bookings',
      axisTicks: { show: true },
      axisBorder: { show: true, color: '#008FFB' },
      labels: { style: { colors: '#008FFB' } },
      title: { text: "عدد الحجوزات (بالآلاف)", style: { color: '#008FFB' } }
    },
    {
      seriesName: 'Occupancy Rate',
      opposite: true,
      axisTicks: { show: true },
      axisBorder: { show: true, color: '#00E396' },
      labels: { style: { colors: '#00E396' } },
      title: { text: "معدل الإشغال (%)", style: { color: '#00E396' } }
    },
    {
      seriesName: 'Revenue',
      opposite: true,
      axisTicks: { show: true },
      axisBorder: { show: true, color: '#FEB019' },
      labels: { style: { colors: '#FEB019' } },
      title: { text: "الإيرادات (بالألف دولار)", style: { color: '#FEB019' } }
    }
  ],
  tooltip: {
    fixed: {
      enabled: true,
      position: 'topLeft',
      offsetY: 30,
      offsetX: 60
    },
  },
  legend: {
    horizontalAlign: 'left',
    offsetX: 40
  }
};

var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();





var options = {
  series: [50, 20, 15, 10, 5], // نسب الإيرادات حسب الأنشطة
  chart: {
    width: 500,
    type: 'pie',
  },
  labels: ['الإقامة', 'المطاعم', 'المناسبات', 'الخدمات الإضافية', 'الأنشطة الترفيهية'],
  colors: ['#8DDAE8', '#D2F89F', '#CCAFF6', '#EBA1C0', '#46AB83'], // الألوان الجديدة
  title: {
    text: '',
    align: 'center',
    style: {
      fontSize: '18px',
      fontWeight: 'bold'
    }
  },
  legend: {
    position: 'right',
    fontSize: '14px'
  },
  dataLabels: {
    enabled: true,
    formatter: function (val) {
      return val.toFixed(1) + "%";
    }
  },
  responsive: [{
    breakpoint: 480,
    options: {
      chart: {
        width: 400
      },
      legend: {
        position: 'bottom'
      }
    }
  }]
};

var chart = new ApexCharts(document.querySelector("#chart2"), options);
chart.render();


      