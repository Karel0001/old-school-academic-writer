const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const fs = require("fs");

const BASE = "d:/AI workspace/Academic writer/EJPC/Figures";
const svgPath = `${BASE}/pa_mortality_dose_response.svg`;
const pngPath = `${BASE}/ga_chart.png`;
const pptxPath = `${BASE}/Graphical_Abstract.pptx`;

async function main() {
  // 1. Convert SVG to high-res PNG (2x native resolution for crisp rendering)
  const svgBuf = fs.readFileSync(svgPath);
  await sharp(svgBuf).resize(1600, 1000).png().toFile(pngPath);
  console.log("PNG rendered (1600×1000)");

  // 2. Build PPTX — single clean slide
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";  // 10" × 5.625"
  pres.author = "Zhiwei Tao";
  pres.title = "Graphical Abstract — PA and CHD Mortality";

  const slide = pres.addSlide();
  slide.background = { color: "FAFBF8" };

  // Full graphical abstract image, centered with small margins
  // Image aspect: 1600/1000 = 8:5 = 1.6
  // Fit to nearly full slide: 9.0" wide → 5.625" tall (fills slide perfectly)
  slide.addImage({
    path: pngPath,
    x: 0.45,
    y: 0.08,
    w: 9.1,
    h: 5.3,
    sizing: { type: "contain", w: 9.1, h: 5.3 }
  });

  await pres.writeFile({ fileName: pptxPath });
  console.log("PPTX saved → " + pptxPath);
}

main().catch(err => { console.error(err); process.exit(1); });
