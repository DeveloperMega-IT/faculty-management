const reportConfig = {
  as_hr_02: {
    title: 'Health & Fitness Assessment',
    sections: [
      {
        title: 'Key Body Vitals',
        fields: [
          {
            label: 'Heart Rate',
            path: 'vitalsMap.vitals.heart_rate',
            unit: 'bpm',
          },
          {
            label: 'Blood Pressure',
            path: 'vitalsMap.vitals.bp_sys',
            path2: 'vitalsMap.vitals.bp_dia',
            unit: 'mmHg',
            formatter: (val1, val2) => `${val1}/${val2}`,
          },
          {
            label: 'Respiratory Rate',
            path: 'vitalsMap.vitals.resp_rate',
            unit: 'breaths/min',
          },
        ],
      },
      {
        title: 'Body Composition',
        fields: [
          {
            label: 'BMI',
            path: 'bodyCompositionData.BMI',
          },
          {
            label: 'BMR',
            path: 'bodyCompositionData.BMR',
          },
        ],
      },
    ],
  },
  as_card_01: {
    title: 'Cardiac Assessment',
    sections: [
      {
        title: 'Key Body Vitals',
        fields: [
          {
            label: 'Heart Rate',
            path: 'vitalsMap.vitals.heart_rate',
            unit: 'bpm',
          },
          {
            label: 'Blood Pressure',
            path: 'vitalsMap.vitals.bp_sys',
            path2: 'vitalsMap.vitals.bp_dia',
            unit: 'mmHg',
            formatter: (val1, val2) => `${val1}/${val2}`,
          },
        ],
      },
      {
        title: 'Body Composition',
        fields: [
          {
            label: 'BMI',
            path: 'bodyCompositionData.BMI',
          },
        ],
      },
      {
        title: 'Cardiovascular Endurance',
        fields: [
            {
                label: 'Jog Test',
                path: 'exercises[2].setList[0].time',
                unit: 's'
            }
        ]
      }
    ],
  },
};

module.exports = reportConfig;
