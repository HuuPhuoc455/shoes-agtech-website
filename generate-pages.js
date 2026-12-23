const fs = require("fs");
const path = require("path");

const root = __dirname;
const posts = JSON.parse(fs.readFileSync(path.join(root, "posts.json"), "utf8"));

function decode(text = "") {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(text = "") {
  return text.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function getHeroTheme(title) {
  const name = decode(title).toLowerCase();
  if (name.includes("tuyển dụng")) return "careers";
  if (name.includes("liên hệ") || name.includes("contact")) return "contact";
  if (name.includes("nhà đầu tư")) return "investor";
  if (name.includes("tin tức") && name.includes("tôm")) return "aquaculture";
  if (name.includes("tin tức")) return "news";
  if (name.includes("tôm") || name.includes("thủy sản")) return "aquaculture";
  if (name.includes("lúa") || name.includes("nông nghiệp")) return "field";
  if (name.includes("robot") || name.includes("airboots")) return "technology";
  return "editorial";
}

function header(title, subtitle) {
  const theme = getHeroTheme(title);
  const heroWords = {
    careers: "CAREERS",
    contact: "CONTACT",
    investor: "GROWTH",
    aquaculture: "AQUA",
    news: "NEWS",
    field: "FIELD",
    technology: "ROBOT",
    editorial: "AGTECH"
  };
  const heroPhotos = {
    news: {
      src: "../assets/images/home-news-5-hq.jpg",
      alt: "Đội ngũ SHOES AGTECH tại lễ công bố giải thưởng khởi nghiệp"
    },
    careers: {
      src: "../assets/images/about_team.jpg",
      alt: "Đội ngũ SHOES AGTECH tại lễ trao giải AiViet Innovation Award 2024"
    },
    investor: {
      src: "../assets/images/field.jpg",
      alt: "Robot Airboots hoạt động trên ruộng nước"
    }
  };
  const heroPhoto = heroPhotos[theme];
  const heroVisual = heroPhoto
    ? `<figure class="inner-hero-photo"><img src="${heroPhoto.src}" alt="${heroPhoto.alt}" fetchpriority="high" decoding="async"></figure>`
    : "";
  return `<!doctype html>
<html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(decode(title))} | SHOES AGTECH</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../styles.css"></head><body>
<header class="nav-wrap" id="top"><nav class="nav container"><a class="brand" href="../index.html"><img src="../assets/images/logo.webp" alt="SHOES AGTECH"></a>
<button class="menu-button" type="button" aria-expanded="false" aria-label="Mở menu"><span></span><span></span><span></span></button>
<div class="nav-links"><a href="../about-us/index.html">Giới thiệu</a><div class="nav-dropdown"><a href="../s30-robot-nong-nghiep/index.html">Sản phẩm <span>⌄</span></a><div class="nav-dropdown-menu"><a href="../s30-robot-nong-nghiep/index.html">S30 – Robot nông nghiệp</a><a href="../s10s/index.html">S16-S – Robot nuôi tôm</a></div></div><a href="../index.html#applications">Ứng dụng</a><a href="../index.html#awards">Giải thưởng</a><a href="../tin-tuc/index.html">Tin tức</a></div>
<a class="nav-cta" href="../contact/index.html">Liên hệ tư vấn <span>↗</span></a></nav></header>
<main><section class="inner-hero" data-theme="${theme}" data-word="${heroWords[theme]}">${heroVisual}<div class="container inner-hero-grid reveal"><div><p class="section-kicker">SHOES AGTECH</p><h1>${escapeHtml(decode(title))}</h1>${subtitle ? `<p>${escapeHtml(decode(subtitle))}</p>` : ""}</div></div></section>`;
}

const footer = `</main><footer class="footer"><div class="container footer-grid"><div class="footer-brand"><img src="../assets/images/logo.webp" alt="SHOES AGTECH"><p>Giải pháp cơ giới hóa và nông nghiệp thông minh “Make in Vietnam”.</p></div><div><h3>Sản phẩm</h3><a href="../s30-robot-nong-nghiep/index.html">Airboots S30</a><a href="../s10s/index.html">Airboots S16-S</a></div><div><h3>Liên kết</h3><a href="../about-us/index.html">Giới thiệu</a><a href="../tin-tuc/index.html">Tin tức</a></div><div><h3>Liên hệ</h3><a href="tel:0946488846">0946488846</a><a href="mailto:shoes.jsc@gmail.com">shoes.jsc@gmail.com</a><p>A9 Thuận Phát, Lê Thị Chợ, P. Phú Nhuận, TP.HCM</p></div></div><div class="container footer-bottom"><span>© 2026 SHOES AGTECH</span><div><a href="../index.html">Trang chủ</a><a href="https://www.youtube.com/@ShoesAgtech">YouTube</a></div></div></footer><script src="../script.js"></script></body></html>`;

function writeFolder(slug, html) {
  const dir = path.join(root, slug);
  fs.mkdirSync(dir, { recursive: true });
  const pageHtml = html.replace(
    /(<div class="nav-links">[\s\S]*?)<a href="\.\.\/index\.html#applications">Ứng dụng<\/a><a href="\.\.\/index\.html#awards">Giải thưởng<\/a>/,
    '$1<a href="../investor/index.html">Nhà đầu tư</a>'
  );
  fs.writeFileSync(path.join(dir, "index.html"), pageHtml);
}

writeFolder("s30-robot-nong-nghiep", `<!doctype html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AIRBOOTS S30 – Robot nông nghiệp | SHOES AGTECH</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="../styles.css"></head><body>
<header class="nav-wrap" id="top"><nav class="nav container"><a class="brand" href="../index.html"><img src="../assets/images/logo.webp" alt="SHOES AGTECH"></a><button class="menu-button" type="button" aria-expanded="false" aria-label="Mở menu"><span></span><span></span><span></span></button><div class="nav-links"><a href="../about-us/index.html">Giới thiệu</a><div class="nav-dropdown"><a href="../s30-robot-nong-nghiep/index.html">Sản phẩm <span>⌄</span></a><div class="nav-dropdown-menu"><a href="../s30-robot-nong-nghiep/index.html">S30 – Robot nông nghiệp</a><a href="../s10s/index.html">S16-S – Robot nuôi tôm</a></div></div><a href="../index.html#applications">Ứng dụng</a><a href="../index.html#awards">Giải thưởng</a><a href="../tin-tuc/index.html">Tin tức</a></div><a class="nav-cta" href="../contact/index.html">Liên hệ tư vấn <span>↗</span></a></nav></header>
<main><section class="product-hero"><div class="container product-hero-grid"><div class="reveal"><p class="eyebrow"><span></span> Robot nông nghiệp nổi tự hành</p><h1>AIRBOOTS <span>S30</span></h1><p>Robot nổi siêu nhẹ dành cho đồng lúa. Tích hợp gieo hạt, bón phân, phun thuốc và lập lộ trình GPS/RTK trên cùng một thiết bị.</p><div class="hero-actions"><a class="button button-primary" href="../contact/index.html">Nhận tư vấn <span>→</span></a><a class="button button-ghost" href="https://www.youtube.com/watch?v=fR4lHCmtLqw" target="_blank">▶ Xem video</a></div><div class="product-stat-grid"><article><strong>50kg</strong><span>Tải trọng</span></article><article><strong>20–30ha</strong><span>Năng suất/ngày</span></article><article><strong>60–120p</strong><span>Mỗi lần sạc</span></article><article><strong>2km</strong><span>Khả năng điều khiển</span></article></div></div><img class="product-hero-img reveal" src="../assets/images/banner.png" alt="Robot nông nghiệp Airboots S30"></div></section>
<section class="section"><div class="container"><div class="section-heading reveal"><div><p class="section-kicker">Ba chức năng chính</p><h2>Một robot – trọn quy trình <span>canh tác</span></h2></div><p>Giảm phụ thuộc nhân công, tối ưu vật tư và làm việc chính xác theo lộ trình đã lập.</p></div><div class="product-feature-grid reveal"><article class="product-feature"><b>01</b><h3>Gieo hạt</h3><p>Sải gieo 6–8m, rải đều và tăng khả năng nảy mầm. Lưu lộ trình theo từng thửa ruộng.</p></article><article class="product-feature"><b>02</b><h3>Bón phân</h3><p>Sải bón 8–16m, phân bổ đều theo giai đoạn sinh trưởng và giảm hao hụt phân bón.</p></article><article class="product-feature"><b>03</b><h3>Phun thuốc</h3><p>Sải phun 8–16m, phun sát ruộng, không tạo gió xoáy hoặc bay thuốc như thiết bị bay.</p></article></div><div class="gallery-grid reveal"><img src="../assets/images/s30_detail.jpg" alt="Airboots S30 hoạt động trên mặt nước"><img src="../assets/images/rice.jpg" alt="Airboots trên ruộng lúa"><img src="../assets/images/field.jpg" alt="Cánh đồng lúa thực tế"><img src="../assets/images/s30_full1.jpg" alt="Cấu trúc Airboots S30"></div></div></section>
<section class="section" style="background:#f5f7ef"><div class="container"><div class="split-feature reveal"><div class="split-media"><img src="../assets/images/s30_detail.jpg" alt="Cấu trúc nổi Airboots S30"></div><div><p class="section-kicker">Thiết kế nổi siêu nhẹ</p><h2>Trượt trên ruộng.<br>Không đè nén đất.</h2><p>Airboots sử dụng hệ thống phao nổi và cấu trúc siêu nhẹ để di chuyển trên ruộng bùn, ruộng nước và ruộng lúa từ 0–60 ngày tuổi. Máy không tạo rãnh kỹ thuật, không đè cây non và không làm hỏng kết cấu đất.</p><ul><li>Bảo toàn mật độ cây trồng</li><li>Giữ kết cấu đất và hệ vi sinh vật</li><li>Giảm hao hụt giống, phân bón và thuốc</li><li>Không cần xin phép bay như drone</li></ul></div></div><div class="split-feature reverse reveal"><div class="split-media"><img src="../assets/images/rice.jpg" alt="Hệ thống tự động gieo bón phun"></div><div><p class="section-kicker">GPS/RTK & điều khiển thông minh</p><h2>Lộ trình chính xác.<br>Tự về điểm xuất phát.</h2><p>Hệ thống GPS/RTK ghi nhớ từng đường đi, tự phát hiện chướng ngại vật như gốc rạ, trụ bờ và lúa cao, đồng thời tối ưu diện tích để giảm trùng lặp và tiết kiệm tài nguyên đầu vào.</p><ul><li>Điều khiển bằng điện thoại</li><li>Hoạt động với lộ trình tối đa 2km</li><li>Cảm biến phát hiện chướng ngại vật</li><li>Có thể vận hành nhiều thiết bị cùng lúc</li></ul></div></div></div></section>
<section class="section"><div class="container"><div class="section-heading reveal"><div><p class="section-kicker">Thông số kỹ thuật</p><h2>Bảng thông số <span>S30</span></h2></div></div><dl class="tech-table reveal"><div class="tech-row"><dt>Tải trọng</dt><dd>50 kg</dd></div><div class="tech-row"><dt>Trọng lượng máy</dt><dd>25 kg</dd></div><div class="tech-row"><dt>Trọng lượng pin</dt><dd>13 kg</dd></div><div class="tech-row"><dt>Số lượng pin</dt><dd>2 cục</dd></div><div class="tech-row"><dt>Sải gieo sạ</dt><dd>6 – 8 m</dd></div><div class="tech-row"><dt>Sải bón phân</dt><dd>8 – 16 m</dd></div><div class="tech-row"><dt>Sải phun thuốc</dt><dd>8 – 16 m</dd></div><div class="tech-row"><dt>Năng suất</dt><dd>20 – 30 ha/ngày</dd></div><div class="tech-row"><dt>Thời gian hoạt động</dt><dd>60 – 120 phút/lần sạc</dd></div><div class="tech-row"><dt>Tốc độ di chuyển</dt><dd>0 – 9 m/s</dd></div><div class="tech-row"><dt>Điều kiện hoạt động</dt><dd>Ruộng bùn, ruộng nước, lúa 0–60 ngày tuổi</dd></div><div class="tech-row"><dt>Điều khiển</dt><dd>Điện thoại thông minh và tay điều khiển, tối đa 2 km</dd></div></dl></div></section>
<section class="section" style="background:#062934;color:white"><div class="container"><div class="section-heading reveal"><div><p class="section-kicker light">Airboots Care 3 năm</p><h2 style="color:white">Đồng hành cùng <span>nhà nông 24/7</span></h2></div></div><div class="care-grid reveal"><article class="care-card" style="background:transparent;color:white;border-color:rgba(255,255,255,.12)"><span>01 · Bảo hành</span><h3>Bảo trì trọn giai đoạn thuê</h3><p>Bảo hành toàn bộ thiết bị trong tối đa 36 tháng, hỗ trợ sửa chữa nhanh và máy dự phòng khi phát sinh lỗi kỹ thuật.</p></article><article class="care-card" style="background:transparent;color:white;border-color:rgba(255,255,255,.12)"><span>02 · Hỗ trợ</span><h3>Đồng hành tận ruộng</h3><ul><li>Cài đặt, sửa đầu phun và thêm bộ rải hạt</li><li>Kiểm tra pin, khung và phao</li><li>Hiệu chỉnh điều khiển 24/7</li><li>Có mặt tại hơn 20 tỉnh thành</li></ul></article><article class="care-card" style="background:transparent;color:white;border-color:rgba(255,255,255,.12)"><span>03 · Đào tạo</span><h3>Làm chủ thiết bị dễ dàng</h3><p>Đào tạo nông dân, hợp tác xã và đại lý kỹ thuật qua thực tế tại ruộng, lớp Zoom hoặc video từng mô-đun.</p></article></div></div></section>
<section class="cta-section"><div class="container cta-grid reveal"><div><p class="section-kicker light">Tư vấn Airboots S30</p><h2>Giải pháp cho mùa vụ <span>hiệu quả hơn.</span></h2></div><div class="cta-action"><p>Nhận tư vấn mô hình gieo sạ, bón phân, phun thuốc và chính sách sử dụng thiết bị.</p><a class="button button-white" href="../contact/index.html">Liên hệ ngay <span>→</span></a></div></div></section></main>` + footer + `</body></html>`);

writeFolder("s10s", `<!doctype html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AIRBOOTS S16-S – Robot nuôi tôm | SHOES AGTECH</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="../styles.css"></head><body>
<header class="nav-wrap" id="top"><nav class="nav container"><a class="brand" href="../index.html"><img src="../assets/images/logo.webp" alt="SHOES AGTECH"></a><button class="menu-button" type="button" aria-expanded="false" aria-label="Mở menu"><span></span><span></span><span></span></button><div class="nav-links"><a href="../about-us/index.html">Giới thiệu</a><div class="nav-dropdown"><a href="../s30-robot-nong-nghiep/index.html">Sản phẩm <span>⌄</span></a><div class="nav-dropdown-menu"><a href="../s30-robot-nong-nghiep/index.html">S30 – Robot nông nghiệp</a><a href="../s10s/index.html">S16-S – Robot nuôi tôm</a></div></div><a href="../index.html#applications">Ứng dụng</a><a href="../index.html#awards">Giải thưởng</a><a href="../tin-tuc/index.html">Tin tức</a></div><a class="nav-cta" href="../contact/index.html">Liên hệ tư vấn <span>↗</span></a></nav></header>
<main><section class="product-hero"><div class="container product-hero-grid"><div class="reveal"><p class="eyebrow"><span></span> Robot nổi thông minh cho thủy sản</p><h1>AIRBOOTS <span>S16-S</span></h1><p>Giải pháp tự động hóa ao nuôi tôm: rải thức ăn, phun vi sinh, giám sát môi trường và điều khiển lộ trình trên mặt nước.</p><div class="hero-actions"><a class="button button-primary" href="../contact/index.html">Nhận tư vấn <span>→</span></a><a class="button button-ghost" href="../robot-nuoi-tom-airboots-s16-s-la-gi/index.html">Đọc bài viết <span>→</span></a></div><div class="product-stat-grid"><article><strong>30ha/ngày</strong><span>Diện tích vận hành</span></article><article><strong>16L</strong><span>Thùng chứa</span></article><article><strong>1–8h</strong><span>Thời gian sử dụng</span></article><article><strong>20km</strong><span>Bán kính điều khiển</span></article></div></div><img class="product-hero-img reveal" src="../assets/images/s16_full_1.jpg" alt="Robot nuôi tôm Airboots S16-S"></div></section>
<section class="section"><div class="container"><div class="section-heading reveal"><div><p class="section-kicker">Ba nhiệm vụ chính</p><h2>Một robot – chăm sóc <span>toàn diện ao tôm</span></h2></div><p>Di chuyển êm trên mặt nước, phân phối đều vật tư và cung cấp dữ liệu giám sát theo thời gian thực.</p></div><div class="product-feature-grid reveal"><article class="product-feature"><b>01</b><h3>Rải thức ăn & vật tư</h3><p>Rải thức ăn, phân bón hoặc vôi bằng đĩa ly tâm. Lưu lượng 0.2–1.5 kg/phút, khoảng rải 6–10m.</p></article><article class="product-feature"><b>02</b><h3>Phun vi sinh</h3><p>Phun hóa chất và vi sinh bằng 4–5 béc, lưu lượng 1–8L/phút và sải phun tối đa 5–12m.</p></article><article class="product-feature"><b>03</b><h3>Giám sát môi trường</h3><p>Camera, cảm biến và GPS/RTK hỗ trợ theo dõi ao, lập lộ trình và giám sát các chỉ số môi trường.</p></article></div><div class="gallery-grid reveal"><img src="../assets/images/s16_full_1.jpg" alt="S16-S vận hành trên ao"><img src="../assets/images/s16_full_2.jpg" alt="S16-S rải thức ăn"><img src="../assets/images/s16_full_3.jpg" alt="S16-S phun vi sinh"><img src="../assets/images/s16_full_4.jpg" alt="S16-S giám sát ao"></div></div></section>
<section class="section" style="background:#f5f7ef"><div class="container"><div class="split-feature reveal"><div class="split-media"><img src="../assets/images/s16_full_2.jpg" alt="Hệ thống rải vật tư S16-S"></div><div><p class="section-kicker">Phân phối đều khắp mặt ao</p><h2>Tôm ăn đều.<br>Vận hành chủ động.</h2><p>Robot rải thức ăn, vôi và vi sinh theo lộ trình đã lập, giảm thao tác thủ công và hạn chế tình trạng phân phối vật tư không đều.</p><ul><li>Thùng chứa 16L</li><li>Tải trọng tối đa 18kg</li><li>Thời gian hoạt động 1–8 giờ</li><li>Vận hành êm, ít tạo sóng</li></ul></div></div><div class="split-feature reverse reveal"><div class="split-media"><img src="../assets/images/s16_full_3.jpg" alt="Camera và điều khiển S16-S"></div><div><p class="section-kicker">Camera · cảm biến · GPS/RTK</p><h2>Quan sát ao.<br>Xử lý kịp thời.</h2><p>Hệ thống camera và cảm biến hỗ trợ người nuôi quan sát tình trạng ao và điều khiển robot. GPS/RTK cho phép tự động theo lộ trình với độ chính xác cao trong điều kiện thực nghiệm phù hợp.</p><ul><li>Điều khiển tay cầm Skydroid T10</li><li>Camera MINIDCAM 15.6g</li><li>Bán kính điều khiển tối đa 20km</li><li>Có thể hỗ trợ giám sát pH, nhiệt độ và oxy khi kết nối cảm biến</li></ul></div></div></div></section>
<section class="section"><div class="container"><div class="section-heading reveal"><div><p class="section-kicker">Thông số kỹ thuật</p><h2>Bảng thông số <span>S16-S</span></h2></div></div><dl class="tech-table reveal"><div class="tech-row"><dt>Trọng lượng máy</dt><dd>12 kg không mang tải</dd></div><div class="tech-row"><dt>Tải trọng tối đa</dt><dd>18 kg</dd></div><div class="tech-row"><dt>Thể tích thùng chứa</dt><dd>16L</dd></div><div class="tech-row"><dt>Kích thước gấp gọn</dt><dd>1167 × 688 × 430 mm</dd></div><div class="tech-row"><dt>Kích thước bung ra</dt><dd>1167 × 1254 × 860 mm</dd></div><div class="tech-row"><dt>Sức cản gió tối đa</dt><dd>Dưới 6 m/s</dd></div><div class="tech-row"><dt>Hệ động cơ</dt><dd>2 động cơ, hệ số KV 150 vòng/phút/volt</dd></div><div class="tech-row"><dt>Bộ rải hạt</dt><dd>Đĩa ly tâm, 0.2–1.5 kg/phút, rải 6–10m</dd></div><div class="tech-row"><dt>Hệ phun vi sinh</dt><dd>4–5 béc, lưu lượng 1–8L/phút, sải 5–12m</dd></div><div class="tech-row"><dt>Tay điều khiển</dt><dd>Skydroid T10, hoạt động tối đa 20 giờ</dd></div><div class="tech-row"><dt>Camera</dt><dd>MINIDCAM, 30 × 29 × 26 mm</dd></div><div class="tech-row"><dt>Pin</dt><dd>Lithium 20.000–30.000 mAh, 6–9kg</dd></div><div class="tech-row"><dt>Thời gian sử dụng</dt><dd>1–8 giờ tùy tải trọng</dd></div><div class="tech-row"><dt>Thời gian sạc</dt><dd>Khoảng 2 giờ</dd></div></dl></div></section>
<section class="section" style="background:#062934;color:white"><div class="container"><div class="section-heading reveal"><div><p class="section-kicker light">Lưu ý vận hành</p><h2 style="color:white">Sử dụng an toàn <span>& hiệu quả</span></h2></div></div><div class="care-grid reveal"><article class="care-card" style="background:transparent;color:white;border-color:rgba(255,255,255,.12)"><span>Bảo quản pin</span><h3>Tránh môi trường ẩm kín</h3><p>Giữ pin khô, không sạc hoặc bảo quản tại nơi ẩm ướt. Ngưng sử dụng nếu pin nóng bất thường, phồng vỏ hoặc có mùi lạ.</p></article><article class="care-card" style="background:transparent;color:white;border-color:rgba(255,255,255,.12)"><span>Điều kiện tín hiệu</span><h3>Chọn điều kiện phù hợp</h3><p>Bán kính vận hành được đo trong môi trường không che khuất tín hiệu, thời tiết không mây mù, không mưa gió và không có vật cản che.</p></article><article class="care-card" style="background:transparent;color:white;border-color:rgba(255,255,255,.12)"><span>Môi trường làm việc</span><h3>Tránh vật liệu nguy hiểm</h3><p>Không sử dụng thiết bị trong môi trường chứa vật liệu nổ hoặc khí ăn mòn, khí độc có thể gây nhiễu hoạt động.</p></article></div></div></section>
<section class="cta-section"><div class="container cta-grid reveal"><div><p class="section-kicker light">Trải nghiệm AIRBOOTS S16-S</p><h2>Chủ động chăm sóc <span>mỗi lô ao.</span></h2></div><div class="cta-action"><p>Liên hệ SHOES AGTECH để xem trình diễn, tư vấn mô hình vận hành và cấu hình phù hợp.</p><a class="button button-white" href="../contact/index.html">Liên hệ ngay <span>→</span></a></div></div></section></main>` + footer + `</body></html>`);

writeFolder("contact", header("Liên hệ SHOES AGTECH", "Nhận tư vấn về sản phẩm, mô hình ứng dụng, bảo hành và hợp tác.") +
  `<div class="contact-grid reveal"><div><div class="contact-card"><span>Điện thoại</span><a href="tel:0946488846">0946488846</a></div><div class="contact-card"><span>Email</span><a href="mailto:shoes.jsc@gmail.com">shoes.jsc@gmail.com</a></div><div class="contact-card"><span>Địa chỉ Việt Nam</span><p>A9, khu dân cư Thuận Phát, đường Lê Thị Chợ, Phường Phú Nhuận, TP.HCM</p></div><div class="contact-card"><span>Địa chỉ Singapore</span><p>18 Sin Ming Lane, #07-13, Midview City, Singapore 573960</p></div></div><form class="contact-form" action="#" onsubmit="event.preventDefault();alert('Cảm ơn bạn đã liên hệ SHOES AGTECH!')"><h2>Gửi yêu cầu tư vấn</h2><input required placeholder="Họ và tên"><input required type="tel" placeholder="Số điện thoại"><input type="email" placeholder="Email"><textarea required placeholder="Nhu cầu hoặc mô hình canh tác"></textarea><button type="submit">Gửi thông tin →</button></form></div>` + footer);

writeFolder("technical-support", header("Hỗ trợ kỹ thuật", "Tư vấn vận hành, bảo trì, thay thế linh kiện và hỗ trợ tận nơi.") +
  `<div class="page-content reveal"><h2>Airboots Care</h2><div class="spec-grid"><article class="spec-card"><strong>24/7</strong><span>Tiếp nhận hỗ trợ sự cố</span></article><article class="spec-card"><strong>20+</strong><span>Tỉnh thành hỗ trợ</span></article><article class="spec-card"><strong>0946488846</strong><span>Hotline kỹ thuật</span></article><article class="spec-card"><strong>Tận nơi</strong><span>Đối với khu vực thử nghiệm</span></article></div><h2>Dịch vụ hỗ trợ</h2><ul><li>Cài đặt thiết bị và hướng dẫn vận hành</li><li>Sửa đầu phun, bổ sung bộ rải hạt</li><li>Kiểm tra pin, khung và phao</li><li>Hiệu chỉnh hệ thống điều khiển</li><li>Giao hàng, lắp đặt tận ruộng và đổi máy dự phòng nếu lỗi kỹ thuật</li></ul></div>` + footer);

// Generate individual news articles from WordPress REST data.
posts.forEach((post) => {
  const title = decode(post.title?.rendered || post.slug);
  const lead = decode(post.excerpt?.rendered || "").slice(0, 700);
  const body = post.content?.rendered || "";
  const cleanBody = body
    .replace(/<p[^>]*>\s*(?:&nbsp;|\s)*<\/p>/g, "")
    .replace(/wp-block-/g, "");
  const html = header(title, lead) +
    `<article class="article-detail reveal"><p class="article-lead">${lead}</p><div class="article-body">${cleanBody}</div></article>` + footer;
  writeFolder(post.slug, html);
});

const postsBySlug = new Map(posts.map((post) => [post.slug, post]));
const newsPostsPerPage = 9;

function articleCard(post, hidden = false) {
  const title = decode(post.title?.rendered || post.slug);
  const excerpt = decode(post.excerpt?.rendered || "");
  const imageTag = (post.content?.rendered || "").match(/<img\b[^>]*>/i)?.[0] || "";
  const imageSource = imageTag.match(/\bsrc=["']([^"']+)["']/i)?.[1] || "../assets/images/rice.jpg";
  const imageSrcSet = imageTag.match(/\bsrcset=["']([^"']+)["']/i)?.[1] || "";
  const safeTitle = escapeHtml(title);
  const safeExcerpt = escapeHtml(excerpt.slice(0, 150));
  const imageAttributes = imageSrcSet
    ? ` srcset="${imageSrcSet}" sizes="(max-width: 720px) 100vw, (max-width: 980px) 50vw, 33vw"`
    : "";
  return `<a class="article-card"${hidden ? " hidden" : ""} href="../${post.slug}/index.html"><img src="${imageSource}"${imageAttributes} alt="${safeTitle}" loading="lazy" decoding="async"><div><span>SHOES AGTECH</span><h3>${safeTitle}</h3><p>${safeExcerpt}${excerpt.length > 150 ? "…" : ""}</p></div></a>`;
}

const newsCategories = [
  {
    id: "tin-tuc-doanh-nghiep",
    title: "Tin tức doanh nghiệp",
    description: "Hoạt động, đội ngũ và hành trình phát triển các giải pháp của SHOES AGTECH.",
    slugs: [
      "robot-nuoi-tom-airboots-s16-s-la-gi",
      "tu-dong-hoa-nong-nghiep-duoc-hien-thuc-hoa-can-su-cai-tien-lien-tuc",
      "bai-hoc-thuc-te-tu-nhung-chuyen-di",
      "mo-hinh-lua-tom-van-hanh-ruong-ao-2-vu-tom-1-vu-lua",
      "hanh-trinh-airboots-tu-drone-nong-nghiep-den-robot-noi"
    ]
  },
  {
    id: "tin-tuc-thi-truong",
    title: "Tin tức thị trường",
    description: "Xu hướng, mùa vụ và những vấn đề thực tế đang tác động đến ngành nông nghiệp, thủy sản.",
    slugs: [
      "mo-hinh-lua-tom-van-hanh-ruong-ao-2-vu-tom-1-vu-lua",
      "xu-ly-nuoc-ao-tom-dung-thoi-diem-khi-thoi-tiet-that-thuong",
      "xam-nhap-man-khien-lich-thoi-vu-bi-siet-chat-ap-luc-nao-don-vao-khau-cham-soc-sau-xuong-giong",
      "nganh-tom-2026-tang-truong-xuat-khau-va-bai-toan-quan-ly-ao",
      "nghe-nuoi-tom-va-bai-toan-ke-thua"
    ]
  },
  {
    id: "tin-tuc-chuyen-nganh",
    title: "Tin tức chuyên ngành",
    description: "Kiến thức và góc nhìn chuyên sâu về robot, tự động hóa, canh tác lúa và nuôi trồng thủy sản.",
    slugs: [
      "bai-hoc-thuc-te-tu-nhung-chuyen-di",
      "xu-ly-nuoc-ao-tom-dung-thoi-diem-khi-thoi-tiet-that-thuong",
      "xam-nhap-man-khien-lich-thoi-vu-bi-siet-chat-ap-luc-nao-don-vao-khau-cham-soc-sau-xuong-giong",
      "hanh-trinh-airboots-tu-drone-nong-nghiep-den-robot-noi",
      "nganh-tom-2026-tang-truong-xuat-khau-va-bai-toan-quan-ly-ao",
      "nghe-nuoi-tom-va-bai-toan-ke-thua",
      "nong-nghiep-xanh-nhin-tu-khau-van-hanh",
      "co-gioi-hoa-va-tu-dong-hoa-khac-nhau-o-dau",
      "vi-sao-ruong-lua-nen-dat-yeu-kho-co-gioi-hoa",
      "giam-tiep-xuc-voi-thuoc-bvtv",
      "bon-phan-khong-deu-anh-huong-den-su-sinh-truong-cua-lua",
      "airboots-co-the-lam-viec-trong-nhung-dieu-kien-ruong-nao",
      "robot-nong-nghiep-co-thay-the-nguoi-nong-dan-khong",
      "cach-tiet-kiem-nhan-cong-nuoi-tom",
      "nuoi-tom-quang-canh-co-nen-ung-dung-tu-dong-hoa",
      "ao-tom-rong-kho-cho-an-rai-vi-sinh-khoang-dong-deu",
      "shoes-agtech-tai-nic-scale-x-demo-day",
      "vai-tro-robot-trong-nong-nghiep-airboots-thay-doi-cach-lam-nong",
      "drone-va-airboots-s30-co-gioi-hoa-ruong-lua",
      "vai-tro-cua-vi-sinh-trong-quan-ly-moi-truong-ao-tom",
      "airboots-s16-s-phan-bo-nhieu-loai-vat-tu-ao-tom",
      "cac-cau-hoi-thuong-gap-ve-airboots-s16-s-shoes-agtech",
      "nuoi-tom-quang-canh-tang-nang-suat-hieu-qua-kinh-te",
      "airboots-s16-s-he-sinh-thai-robot-nuoi-tom-shoes-agtech",
      "airboots-s16-s-ghi-nhan-du-lieu-giup-nguoi-nuoi-tom-nhu-the-nao",
      "airboots-s16-s-co-phai-chi-la-robot-cho-tom-an",
      "shoes-agtech-phat-trien-airboots-s16-s-tu-nhung-bai-toan-nao-cua-nguoi-nuoi-tom",
      "thieu-lao-dong-cong-viec-trong-ao-tom-co-the-giao-cho-ai",
      "airboots-s16s-giup-viec-rai-vi-sinh-thay-doi-nhu-the-nao",
      "vi-sao-tu-dong-hoa-ao-nuoi-tom-dang-tro-thanh-xu-huong-airboots-s16s",
      "robot-nong-nghiep-make-in-vietnam-shoes-agtech",
      "nong-dan-thoi-cong-nghe",
      "doi-moi-sang-tao-trong-nong-nghiep",
      "nuoi-tom-tu-dong-hoa-de-hay-kho",
      "robot-mang-tai-50kg-co-lam-anh-huong-lua-non",
      "tu-dong-hoa-trong-san-xuat-lua",
      "7-loi-ich-robot-noi-airboots-s30-trong-san-xuat-lua",
      "huong-dan-tich-hop-robot-s16-s-vao-mo-hinh-ao-nuoi-tom-cang-xanh-tom-su",
      "ung-dung-robot-s16-s-trong-nuoi-ca-tra-va-ca-ro-phi-xuat-khau",
      "dau-tu-robot-s16-s-bao-lau-thu-hoi-von",
      "tai-sao-robot-s16-s-co-the-chong-stress-hieu-qua-cho-tom-the-chan-trang",
      "phun-vi-sinh-xu-ly-nuoc-ao-tom-bang-robot-hieu-qua-va-tiet-kiem-nhan-cong",
      "giai-phap-rai-thuc-an-tu-dong-tiet-kiem-dong-deu-va-chinh-xac",
      "airboots-s16-s-giai-phap-nang-cao-nang-suat-cho-ao-tom-quang-canh-dien-tich-lon",
      "airboots-s16-s-robot-nuoi-tom-tu-dong-tich-hop-cong-nghe-da-nhiem",
      "giai-phap-nuoi-tom-thong-minh-shoes-agtech",
      "gieo-sa-bang-drone",
      "drone-phun-thuoc-roi-gay-chay-lon",
      "drone-phun-thuoc-hieu-qua-thuc-hay-quang-cao-thoi-phong"
    ]
  }
];

const newsTabButtons = newsCategories.map((category, index) =>
  `<button class="news-tab" id="${category.id}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="panel-${category.id}" tabindex="${index === 0 ? 0 : -1}" data-news-tab="${category.id}"><span>${category.title}</span><small>${category.slugs.length} bài</small></button>`
).join("");

const newsPanels = newsCategories.map((category, index) => {
  const cards = category.slugs.map((slug, postIndex) => {
    const post = postsBySlug.get(slug);
    if (!post) throw new Error(`Missing news post in posts.json: ${slug}`);
    return articleCard(post, postIndex >= newsPostsPerPage);
  }).join("");
  const pageCount = Math.ceil(category.slugs.length / newsPostsPerPage);
  const pagination = pageCount > 1
    ? `<nav class="news-pagination" aria-label="Phân trang: ${escapeHtml(category.title)}"><button class="news-page-button news-page-direction" type="button" data-news-page="previous" aria-label="Trang trước" disabled><span aria-hidden="true">‹</span><span class="news-page-label">Trước</span></button><div class="news-page-numbers">${Array.from({ length: pageCount }, (_, pageIndex) => `<button class="news-page-button" type="button" data-news-page="${pageIndex + 1}" aria-label="Trang ${pageIndex + 1}"${pageIndex === 0 ? ' aria-current="page"' : ""}>${pageIndex + 1}</button>`).join("")}</div><button class="news-page-button news-page-direction" type="button" data-news-page="next" aria-label="Trang sau"><span class="news-page-label">Sau</span><span aria-hidden="true">›</span></button></nav>`
    : "";
  return `<section class="news-panel" id="panel-${category.id}" role="tabpanel" aria-labelledby="${category.id}" data-news-page-size="${newsPostsPerPage}"${index === 0 ? "" : " hidden"}><div class="news-panel-heading"><div><p class="section-kicker">DANH MỤC TIN TỨC</p><h2>${category.title}</h2></div><p>${category.description}</p></div><div class="article-grid">${cards}</div>${pagination}</section>`;
}).join("");

writeFolder("tin-tuc", header("Tin tức – chia sẻ", "Cập nhật hoạt động, xu hướng thị trường và kiến thức chuyên ngành nông nghiệp.") +
  `<section class="page-content news-page reveal"><div class="news-tabs" role="tablist" aria-label="Danh mục tin tức">${newsTabButtons}</div>${newsPanels}</section>` + footer);

writeFolder("investor", header("Nhà đầu tư SHOES AGTECH", "Cơ hội đồng hành cùng giải pháp robot nông nghiệp Make in Vietnam.") +
  `<div class="page-content investor-page reveal">
    <section class="investor-opening">
      <div>
        <p class="section-kicker">VÌ SAO ĐẦU TƯ VÀO SHOES AGTECH?</p>
        <h2>Robot nông nghiệp thiết kế cho điều kiện đồng ruộng Việt Nam.</h2>
        <p>SHOES AGTECH là startup tiên phong trong lĩnh vực robot nông nghiệp nổi siêu nhẹ. Sản phẩm chiến lược Airboots được phát triển cho điều kiện đồng ruộng Việt Nam và các thị trường đang phát triển; công ty đang mở rộng quy mô sản xuất và thị trường thông qua các cơ hội hợp tác, với mô hình Robot-as-a-Service (RaaS) được giới thiệu trên website nguồn.</p>
        <p class="investor-source-note">Thông tin về thị trường, mô hình kinh doanh và lộ trình dưới đây được tổng hợp từ trang Nhà đầu tư của SHOES AGTECH.</p>
      </div>
      <img src="https://shoesagtech.com/wp-content/uploads/2025/06/15-1-1024x683.jpg" alt="Hình ảnh từ trang giới thiệu cơ hội đầu tư SHOES AGTECH" loading="lazy" decoding="async">
    </section>

    <section class="investor-section investor-video-section">
      <p class="section-kicker">VIDEO VỀ SHOES AGTECH</p>
      <h2>Airboots qua góc nhìn truyền thông</h2>
      <div class="youtube-grid investor-video-grid">
        <article class="youtube-card">
          <a class="youtube-thumbnail" href="https://www.youtube.com/watch?v=VSPmlYvcHEM" target="_blank" rel="noopener noreferrer" aria-label="Xem video Máy tự động gieo hạt, bón phân với VTV3">
            <img src="https://i.ytimg.com/vi/VSPmlYvcHEM/mqdefault.jpg" alt="" loading="lazy" decoding="async">
            <span class="youtube-play" aria-hidden="true">▶</span>
          </a>
          <div class="youtube-caption"><h3>Máy tự động gieo hạt, bón phân – Cafe sáng với VTV3</h3><span>SHOES AGTECH · VTV3</span></div>
        </article>
        <article class="youtube-card">
          <a class="youtube-thumbnail" href="https://www.youtube.com/watch?v=AC8Da3JDrng" target="_blank" rel="noopener noreferrer" aria-label="Xem video SHOES AGTECH trên VTV Cần Thơ">
            <img src="https://i.ytimg.com/vi/AC8Da3JDrng/mqdefault.jpg" alt="" loading="lazy" decoding="async">
            <span class="youtube-play" aria-hidden="true">▶</span>
          </a>
          <div class="youtube-caption"><h3>SHOES AGTECH trên hành trình tại Đồng bằng sông Cửu Long</h3><span>VTV Cần Thơ · 15/11/2024</span></div>
        </article>
      </div>
    </section>

    <section class="investor-section">
      <p class="section-kicker">THỊ TRƯỜNG</p>
      <h2>Tiềm năng cơ giới hóa nông nghiệp</h2>
      <p>Thị trường cơ giới hóa nông nghiệp toàn cầu đã vượt 100 tỷ USD. Đồng bằng sông Cửu Long là khu vực triển khai ban đầu với 13 tỉnh, hơn 3,8 triệu ha lúa và 500.000 ha nuôi trồng thủy sản. Ngành AgriTech Đông Nam Á được trang nguồn ước tính tăng trưởng 20–25% mỗi năm.</p>
      <div class="investor-metrics">
        <article><strong>100+ tỷ USD</strong><span>Thị trường cơ giới hóa nông nghiệp toàn cầu</span></article>
        <article><strong>3,8 triệu ha</strong><span>Diện tích lúa tại Đồng bằng sông Cửu Long</span></article>
        <article><strong>500.000 ha</strong><span>Diện tích nuôi trồng thủy sản trong khu vực</span></article>
        <article><strong>20–25%</strong><span>Tăng trưởng AgriTech Đông Nam Á mỗi năm</span></article>
      </div>
      <figure class="investor-image-break"><img src="https://shoesagtech.com/wp-content/uploads/2025/06/16-1-1024x683.jpg" alt="Hình ảnh từ trang Nhà đầu tư SHOES AGTECH" loading="lazy" decoding="async"></figure>
    </section>

    <section class="investor-section">
      <p class="section-kicker">LỢI THẾ CẠNH TRANH</p>
      <h2>Airboots so với drone và thiết bị truyền thống</h2>
      <div class="investor-table-wrap">
        <table class="investor-table">
          <thead><tr><th scope="col">Tiêu chí</th><th scope="col">Airboots</th><th scope="col">Drone / thiết bị truyền thống</th></tr></thead>
          <tbody>
            <tr><th scope="row">Giá bán hoặc thuê</th><td>Thấp hơn 30–50%</td><td>Chi phí cao, phụ thuộc nhập khẩu</td></tr>
            <tr><th scope="row">Chi phí vận hành</th><td>Thấp hơn 60–70%</td><td>Chi phí cao, cần kỹ thuật viên</td></tr>
            <tr><th scope="row">Thời gian hoàn vốn</th><td>2–6 tháng</td><td>3–4 năm</td></tr>
            <tr><th scope="row">Công nghệ</th><td>Make in Vietnam, mô-đun mở</td><td>Chủ yếu thiết bị ngoại nhập</td></tr>
            <tr><th scope="row">Địa hình</th><td>Ruộng nước, bùn, chia lô nhỏ</td><td>Hạn chế với một số địa hình</td></tr>
          </tbody>
        </table>
      </div>
      <p class="investor-proof"><strong>Thành tựu:</strong> Sản phẩm được cấp bằng sáng chế và đạt giải Nhất AiViet Innovation 2024 theo thông tin trên website SHOES AGTECH.</p>
      <figure class="investor-image-break investor-wide-image"><img src="https://shoesagtech.com/wp-content/uploads/2025/06/22222-1024x336.jpg" alt="Tư liệu hình ảnh về Airboots trên trang Nhà đầu tư SHOES AGTECH" loading="lazy" decoding="async"></figure>
    </section>

    <section class="investor-section">
      <p class="section-kicker">MÔ HÌNH KINH DOANH</p>
      <h2>Cho thuê thiết bị và dịch vụ hỗ trợ</h2>
      <div class="investor-revenue">
        <article><span>Cho thuê thiết bị</span><strong>20 triệu VNĐ/máy</strong><p>Cho thuê theo dự án hoặc hợp tác xã, theo thông tin từ trang nguồn.</p></article>
        <article><span>Dịch vụ sau bán hàng</span><strong>Bảo trì · bảo dưỡng · nâng cấp</strong><p>Phí dịch vụ được báo giá theo từng gói; trang nguồn ghi mức 25–35%.</p></article>
      </div>
      <h3>Các cấu phần kinh doanh</h3>
      <div class="investor-model-grid">
        <article class="investor-model-card"><span>01</span><h3>Khách hàng</h3><p>Công ty dịch vụ drone, doanh nghiệp phân bón và thuốc bảo vệ thực vật, hợp tác xã.</p></article>
        <article class="investor-model-card"><span>02</span><h3>Giá trị cốt lõi</h3><p>Robot nông nghiệp siêu nhẹ; chi phí vận hành khoảng 1/3 drone, tải trọng gấp 3 lần, pin 1–2 giờ và không cần xin phép bay.</p></article>
        <article class="investor-model-card"><span>03</span><h3>Kênh phân phối</h3><p>Website, mạng xã hội, hội chợ và triển lãm; đại lý địa phương cùng các đối tác như Lộc Trời.</p></article>
        <article class="investor-model-card"><span>04</span><h3>Quan hệ khách hàng</h3><p>Demo, hỗ trợ kỹ thuật tận nơi và chăm sóc qua Zalo, hotline, Messenger; phản hồi trong 24 giờ theo trang nguồn.</p></article>
        <article class="investor-model-card"><span>05</span><h3>Dòng doanh thu</h3><p>Cho thuê theo vụ/mùa, gói dịch vụ dài hạn cho hợp tác xã và hợp tác tài trợ với tổ chức nông nghiệp.</p></article>
        <article class="investor-model-card"><span>06</span><h3>Hoạt động chính</h3><p>Nghiên cứu robot nổi, thử nghiệm thực địa, demo sản phẩm, marketing và chăm sóc khách hàng.</p></article>
        <article class="investor-model-card"><span>07</span><h3>Tài nguyên chính</h3><p>Đội ngũ kỹ sư, chuyên gia cơ khí và điều khiển; phòng lab tại Đại học Bách khoa TP.HCM và tài sản trí tuệ.</p></article>
        <article class="investor-model-card"><span>08</span><h3>Đối tác chính</h3><p>Viện nghiên cứu, trường đại học, chính quyền địa phương, trạm khuyến nông và đại lý thiết bị.</p></article>
        <article class="investor-model-card"><span>09</span><h3>Cơ cấu chi phí</h3><p>Nghiên cứu và phát triển, chế tạo mô-đun, marketing, demo, đào tạo kỹ thuật, bảo trì và hậu mãi.</p></article>
      </div>
      <figure class="investor-image-break"><img src="https://shoesagtech.com/wp-content/uploads/2025/06/11-1-1024x683.jpg" alt="Hình ảnh hoạt động của SHOES AGTECH" loading="lazy" decoding="async"></figure>
    </section>

    <section class="investor-section">
      <p class="section-kicker">LỘ TRÌNH PHÁT TRIỂN</p>
      <h2>Các giai đoạn theo kế hoạch công bố</h2>
      <div class="investor-roadmap">
        <article><span>2025–2026</span><h3>Hoàn tất R&D</h3><p>Mở rộng sản xuất lên 500 máy và vận hành tại 10 tỉnh.</p></article>
        <article><span>2026–2027</span><h3>Mở rộng Đông Nam Á</h3><p>Đưa sản phẩm vào Thái Lan, Indonesia và Philippines.</p></article>
        <article><span>2028+</span><h3>Mở rộng công nghệ</h3><p>Tích hợp AI, mở rộng sang cây trồng khác và thương mại hóa toàn cầu.</p></article>
      </div>
      <figure class="investor-image-break"><img src="https://shoesagtech.com/wp-content/uploads/2025/06/7-2-1024x683.jpg" alt="Hình ảnh về lộ trình phát triển SHOES AGTECH" loading="lazy" decoding="async"></figure>
    </section>

    <section class="investor-contact" id="investor-contact">
      <div>
        <p class="section-kicker light">HỢP TÁC ĐẦU TƯ</p>
        <h2>Cùng mở rộng nông nghiệp công nghệ cao</h2>
        <p>Liên hệ SHOES AGTECH để nhận hồ sơ pitch deck, báo cáo tài chính tóm tắt, kế hoạch mở rộng thị trường 2025–2028 và thông tin sở hữu trí tuệ sản phẩm.</p>
        <a class="button button-white" href="https://docs.google.com/forms/d/e/1FAIpQLSfLMlKpQnEgxN9wy3ZUWp7XhWNoEYAIM1pGW2_Zf54LsLz9BA/viewform" target="_blank" rel="noopener noreferrer">Liên hệ hợp tác <span>↗</span></a>
      </div>
      <div class="investor-contact-details">
        <div><span>Email đầu tư</span><a href="mailto:nganle@airboots.net">nganle@airboots.net</a></div>
        <div><span>Hotline đầu tư</span><a href="tel:0946488846">0946 488 846</a></div>
        <div><span>Văn phòng</span><p>Tòa nhà A9, Khu dân cư Thuận Phát, đường Lê Thị Chợ, phường Phú Thuận, Quận 7, TP.HCM</p></div>
      </div>
    </section>
  </div>` + footer);

// Core additional pages discovered by sitemap.
writeFolder("airboots", header("Airboots", "Robot nổi thông minh cho ruộng lúa, ao nuôi và mô hình canh tác hiện đại.") +
  `<div class="page-content reveal"><h2>Công nghệ nổi dành cho ruộng nước</h2><p>Airboots di chuyển nhẹ trên mặt ruộng, không sa lầy, không làm đổ cây non và không phụ thuộc không gian bay như drone.</p><div class="spec-grid"><a class="spec-card" href="../s30-robot-nong-nghiep/index.html"><strong>S30</strong><span>Nông nghiệp lúa</span></a><a class="spec-card" href="../s10s/index.html"><strong>S16-S</strong><span>Nuôi tôm và thủy sản</span></a></div></div>` + footer);

writeFolder("carring", header("Tuyển dụng", "Cùng SHOES AGTECH phát triển công nghệ nông nghiệp Make in Vietnam.") +
  `<div class="page-content career-page reveal">
    <section class="career-opening" aria-labelledby="career-role">
      <div class="career-opening-card">
        <p class="section-kicker">VỊ TRÍ ĐANG TUYỂN</p>
        <h2 id="career-role">Kỹ sư tự động</h2>
        <p>Tham gia phát triển các hệ thống điều khiển và công nghệ robot phục vụ tự động hóa trong công nghiệp, nông nghiệp thông minh và các lĩnh vực liên quan.</p>
        <div class="career-facts"><span>Địa điểm: TP. Hồ Chí Minh</span><span>Chuyên môn: Điều khiển · Robot · Tự động hóa</span></div>
        <div class="career-actions">
          <a class="button button-primary" href="https://docs.google.com/forms/d/e/1FAIpQLSfLMlKpQnEgxN9wy3ZUWp7XhWNoEYAIM1pGW2_Zf54LsLz9BA/viewform" target="_blank" rel="noopener noreferrer">Ứng tuyển qua biểu mẫu <span>↗</span></a>
          <a class="button button-ghost" href="mailto:shoes.jsc@gmail.com?subject=%E1%BB%A8ng%20tuy%E1%BB%83n%20K%E1%BB%B9%20s%C6%B0%20t%E1%BB%B1%20%C4%91%E1%BB%99ng">Gửi hồ sơ qua email <span>→</span></a>
        </div>
      </div>
      <aside class="career-highlight">
        <span class="career-highlight-label">ENGINEERING · ROBOTICS · AGTECH</span>
        <div><h3>Công nghệ Việt cho nông nghiệp thông minh.</h3><p>Cùng đội ngũ SHOES AGTECH đưa các giải pháp tự động hóa từ ý tưởng đến ứng dụng thực tế.</p></div>
      </aside>
    </section>
    <section aria-labelledby="career-requirements">
      <div class="career-section-heading"><p class="section-kicker">YÊU CẦU ỨNG VIÊN</p><h2 id="career-requirements">Nền tảng chuyên môn</h2></div>
      <div class="career-grid">
        <article class="career-card"><h3>Học vấn & kiến thức</h3><ul><li>Tốt nghiệp các ngành Tự động hóa, Điều khiển, Cơ điện tử, Điện – Điện tử hoặc chuyên ngành liên quan.</li><li>Nắm vững lý thuyết điều khiển, cảm biến và truyền động điện.</li></ul></article>
        <article class="career-card"><h3>Kinh nghiệm chuyên môn</h3><ul><li>Có từ 3 năm kinh nghiệm trong lĩnh vực điều khiển tự động.</li><li>Có kinh nghiệm về điều khiển PID, điều khiển thích nghi; thiết kế, lập trình và vận hành hệ thống điều khiển.</li><li>Ưu tiên kinh nghiệm trong công nghiệp, nông nghiệp thông minh, robot hoặc UAV; có khả năng lập trình nhúng bằng C/C++/Python.</li></ul></article>
        <article class="career-card"><h3>Lập trình & công nghệ</h3><ul><li>Sử dụng C/C++, Python, MATLAB hoặc LabVIEW.</li><li>Có kiến thức về hệ thống nhúng, ROS, AI/ML.</li><li>Hiểu các giao thức Modbus, CAN, Profibus, EtherCAT hoặc OPC UA.</li></ul></article>
        <article class="career-card"><h3>Thiết kế & sơ đồ kỹ thuật</h3><ul><li>Sử dụng Altium, KiCAD hoặc Proteus.</li><li>Đọc hiểu sơ đồ điện và sơ đồ điều khiển.</li></ul></article>
        <article class="career-card"><h3>Kỹ năng làm việc</h3><ul><li>Có khả năng phân tích và xử lý sự cố kỹ thuật.</li><li>Phối hợp hiệu quả với các nhóm cơ khí, phần mềm và điện.</li><li>Giao tiếp tốt, chủ động học hỏi và có tư duy sáng tạo.</li></ul></article>
        <article class="career-card"><h3>Điểm cộng</h3><ul><li>Đã tham gia dự án điều khiển ứng dụng AI.</li><li>Yêu thích môi trường startup và công nghệ ứng dụng.</li><li>Có kinh nghiệm trong nông nghiệp, robot, hàng không vũ trụ hoặc tự động hóa.</li></ul></article>
      </div>
    </section>
    <section class="career-benefits" aria-labelledby="career-benefits-title">
      <p class="section-kicker">QUYỀN LỢI</p><h2 id="career-benefits-title">Đãi ngộ & cơ hội phát triển</h2>
      <div class="career-benefit-grid">
        <article class="career-benefit"><strong>Lương cạnh tranh</strong><p>Mức lương phù hợp với năng lực và kinh nghiệm.</p></article>
        <article class="career-benefit"><strong>Thưởng hiệu quả</strong><p>Thưởng theo kết quả công việc và thưởng cuối năm từ 1–12 tháng lương.</p></article>
        <article class="career-benefit"><strong>Cơ hội ESOP</strong><p>Cơ hội tham gia chương trình sở hữu cổ phần dành cho nhân sự.</p></article>
        <article class="career-benefit"><strong>Bảo hiểm xã hội</strong><p>Thực hiện các chế độ bảo hiểm theo quy định.</p></article>
        <article class="career-benefit"><strong>Hỗ trợ chỗ ở</strong><p>Có chỗ ở miễn phí cho nhân sự.</p></article>
        <article class="career-benefit"><strong>Môi trường công nghệ</strong><p>Tham gia phát triển robot và giải pháp tự động hóa cho nông nghiệp thông minh.</p></article>
      </div>
    </section>
    <section class="career-contact" aria-labelledby="career-contact-title">
      <div><p class="section-kicker light">LIÊN HỆ ỨNG TUYỂN</p><h2 id="career-contact-title">Sẵn sàng đồng hành?</h2><p>Gửi hồ sơ ứng tuyển qua biểu mẫu hoặc liên hệ Ngân để được hỗ trợ.</p><a href="mailto:shoes.jsc@gmail.com">shoes.jsc@gmail.com</a><p><a href="tel:0946488846">Ngân · 0946 488 846</a><br>A9, Khu dân cư Thuận Phát, đường Lê Thị Chợ, phường Phú Thuận, Quận 7, TP. Hồ Chí Minh.</p></div>
      <div><p>Cho chúng tôi biết về kinh nghiệm, kỹ năng và những dự án bạn đã thực hiện.</p><a class="button button-white" href="https://docs.google.com/forms/d/e/1FAIpQLSfLMlKpQnEgxN9wy3ZUWp7XhWNoEYAIM1pGW2_Zf54LsLz9BA/viewform" target="_blank" rel="noopener noreferrer">Mở biểu mẫu ứng tuyển <span>↗</span></a></div>
    </section>
  </div>` + footer);

const categories = {
  "tin-tuc-chan-nuoi-tom": "Tin tức chăn nuôi tôm",
  "tin-tuc-nong-nghiep": "Tin tức nông nghiệp"
};

const allPostsCards = posts.map(articleCard).join("");

Object.entries(categories).forEach(([slug, title]) => {
  writeFolder(slug, header(title, "Thông tin mới nhất thuộc chuyên mục " + title + ".") +
    `<section class="page-content reveal"><div class="article-grid">${allPostsCards}</div></section>` + footer);
});

const newsArchiveRedirects = [
  ["tin-tuc-doanh-nghiep", "tin-tuc-doanh-nghiep", "Tin tức doanh nghiệp"],
  ["tin-tuc-thi-truong", "tin-tuc-thi-truong", "Tin tức thị trường"],
  ["tin-tuc-chuyen-nganh", "tin-tuc-chuyen-nganh", "Tin tức chuyên ngành"]
];

newsArchiveRedirects.forEach(([slug, tabId, title]) => {
  const destination = `../tin-tuc/index.html#${tabId}`;
  writeFolder(slug, `<!doctype html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${destination}"><title>${title} | SHOES AGTECH</title><link rel="canonical" href="https://shoesagtech.com/tin-tuc/"></head><body><p>Danh mục đã được gộp vào trang Tin tức. <a href="${destination}">Xem ${title}</a></p></body></html>`);
});

writeFolder("contact-en", header("Contact SHOES AGTECH", "Contact us for products, applications, maintenance and partnership.") +
  `<div class="contact-grid reveal"><div><div class="contact-card"><span>Phone</span><a href="tel:0946488846">0946488846</a></div><div class="contact-card"><span>Email</span><a href="mailto:shoes.jsc@gmail.com">shoes.jsc@gmail.com</a></div></div><div class="contact-card"><span>Vietnam</span><p>A9 Thuan Phat, Le Thi Cho Street, HCMC</p></div></div>` + footer);

writeFolder("technical-support-en", header("Technical Support", "Operation, maintenance and on-site technical support.") +
  `<div class="page-content reveal"><h2>Airboots Care</h2><ul><li>Device setup and operation training</li><li>Battery and controller checks</li><li>Repair and replacement support</li><li>On-site delivery and installation</li></ul></div>` + footer);
