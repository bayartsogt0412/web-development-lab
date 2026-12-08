# Лаборатори 8 — Нэг цомог, хоёр арга

Репогийн үндсэн index.html файлыг Live Server-ээр нээж, 8 дугаартай картыг сонгоно. Цэсээр Bootstrap, Tailwind CSS, Харьцуулалт гэсэн гурван хуудас руу шилжинэ.

## Хувилбарууд

- **index.html** нь Bootstrap 5.3.3-ийн CSS-ийг jsDelivr CDN-ээс авна. CDN хүрэхгүй үед vendor/bootstrap.min.css файлыг уншина. Цэсийг navbar, картуудыг row-cols-1, row-cols-md-2, row-cols-lg-3 болон card класстай хийв. Нэмэлт Bootstrap JavaScript шаарддаг эвхэгддэг цэс ашиглаагүй. Жижиг дэлгэцэд цэс хоёр дахь мөрөнд шилжинэ.
- **tailwind.html** нь grid, md:grid-cols-2, lg:grid-cols-3 болон бусад utility классыг ашиглана. src/input.css дотор lg хэмжээг 62rem болгож, Bootstrap-ийн 992px босготой тааруулсан. @theme дотор --color-brand тодорхойлсноор bg-brand, text-brand зэрэг классыг ашиглаж болно.
- **css/bootstrap-page.css** дотор .btn-brand нь --bs-btn-bg, --bs-btn-color зэрэг хувьсагчаар өнгөө авна. **css/gallery.css** нь хоёр хуудсын нийтлэг үсэг, 3D эргэлт, хөдөлгөөнийг хариуцна.
- **js/gallery.js** нь Bootstrap дээр data-bs-theme, Tailwind дээр html элементийн dark классыг солино. @custom-variant dark нь dark: угтвартай классуудыг идэвхжүүлнэ. Хоёр хувилбар өнгөний сонголтыг localStorage-д хамт хадгална.
- **compare.html** дотор хэмжилтийн хүснэгт, дүгнэлт, Lighthouse-ийн хоёр эх тайлан бий.

## Tailwind-ийг дахин хөрвүүлэх

CSS бэлэн тул сайт шууд ажиллана. SCSS хөрвүүлэгч шаардахгүй. Репогийн үндсэн хавтаснаас Node.js болон npm ашиглана.

```powershell
cd lab8
npm ci
npm run build
cd ..
```

Засвар хийхдээ lab8 хавтас дотроос npm run watch ажиллуулж болно. Ctrl+C дарж зогсооно. GitHub Pages-д css/tailwind.css файлыг хамт оруулна. node_modules хавтсыг .gitignore-д бүртгэсэн.

## Хамгаалахдаа

1. Дэлгэцийн өргөнийг багасгаж, картууд 3, 2, 1 баганаар шилжихийг харуулна.
2. Ус шүүлтүүрээр хоёр зураг үлдээнэ. Карт дээр дарж эсвэл Tab, Enter ашиглан эргүүлнэ.
3. Бараан горимыг асаагаад нөгөө хувилбарт шилжинэ. Хөгжүүлэгчийн хэрэгслээр html элементийн өөрчлөлтийг харуулна.
4. Маягтыг хоосон шалгаад нэр, имэйл, зургийн сонголтын алдааг үзүүлнэ. Зөв бөглөхөд сонгосон нэр гарна. checkValidity(), setCustomValidity() ашиглаж, Bootstrap дээр was-validated класс нэмнэ. Мэдээллийг серверт илгээхгүй.
5. Харьцуулалт руу орж хүснэгтийг тайлбарлана. Нэг картын классын тоонд article болон доторх бүх элементийн class утгыг давхардалтай тоолсон. Товч дангаараа хоёр хувилбарт тус бүр 6 класстай.

## Хэмжилт давтах

Нийтэлсэн хуудас CDN ашигладаг. Хүснэгтийн туршилтыг давтах бол түр хуулбар дээр index.html доторх CDN хаягийг vendor/bootstrap.min.css болгож хоёр хувилбарыг нэг локал серверээс нээнэ. DevTools → Lighthouse → Navigation → Mobile сонгоод Performance, Accessibility, Best Practices, SEO-г шалгана. Тайлангууд results/ дотор бий. Үр дүн нь нэг удаагийн хэмжилт бөгөөд хурд нь төхөөрөмж, сүлжээ болон кэшээс хамаарна.

Хөтчийн Console дотор эхний картын классыг тоолох код

```js
const card = document.querySelector('#photos article');
[card, ...card.querySelectorAll('*')].reduce((sum, el) => sum + el.classList.length, 0);
```

Файлын хэмжээг PowerShell дээр lab8 хавтас дотроос харна.

```powershell
Get-Item index.html, tailwind.html, css/*.css, vendor/*.css, js/gallery.js | Select-Object Name, Length
```
