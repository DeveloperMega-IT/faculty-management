const express = require('express');
const router = express.Router();
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const assessmentData = require('../data');
const reportConfig = require('../reportConfig');

const getValueFromPath = (obj, path) => {
  if (!path) return null;
  return path.split('.').reduce((res, prop) => {
    const arrMatch = prop.match(/(\w+)\[(\d+)\]/);
    if (arrMatch) {
      const arrName = arrMatch[1];
      const arrIndex = arrMatch[2];
      return res && res[arrName] ? res[arrName][arrIndex] : null;
    }
    return res && res[prop] ? res[prop] : null;
  }, obj);
};


router.post('/generate-report', async (req, res) => {
  const { session_id } = req.body;

  if (!session_id) {
    return res.status(400).json({ msg: 'session_id is required' });
  }

  const data = assessmentData.find((d) => d.session_id === session_id);

  if (!data) {
    return res.status(404).json({ msg: 'Assessment data not found' });
  }

  const config = reportConfig[data.assessment_id];

  if (!config) {
    return res.status(400).json({ msg: 'Report configuration not found' });
  }

  let html = `<h1>${config.title}</h1>`;

  config.sections.forEach((section) => {
    html += `<h2>${section.title}</h2>`;
    html += '<ul>';
    section.fields.forEach((field) => {
      const value1 = getValueFromPath(data, field.path);
      const value2 = getValueFromPath(data, field.path2);
      const displayValue = field.formatter
        ? field.formatter(value1, value2)
        : value1;
      html += `<li><strong>${field.label}:</strong> ${displayValue} ${
        field.unit || ''
      }</li>`;
    });
    html += '</ul>';
  });

  const reportsDir = path.join(__dirname, '..', 'reports');
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir);
  }

  const pdfPath = path.join(reportsDir, `${session_id}.pdf`);

  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();
    await page.setContent(html);
    await page.pdf({ path: pdfPath, format: 'A4' });
    await browser.close();

    res.json({ msg: 'PDF generated successfully', path: pdfPath });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
