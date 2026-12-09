# Лаб 10 — Зургийн цомог

Нэгдсэн index.html файлыг VS Code-ийн Live Server-ээр нээгээд 10 дугаартай картыг дарна. Хуудас JavaScript модулиуд ашигладаг. Нэмсэн зураг болон like тухайн нээлттэй хуудсанд хадгалагдана. Маягтаар нэр, газар, огноо нэмэхэд зураггүй карт гарна.

## Хамгаалалт

- js/utils.js файлын makeCounter нь closure ашиглана. compose(f,g)(x) нь f(g(x)) утга буцаана.
- js/photoTools.js хайх, газар болон шошгоор шүүх, likes ба огноогоор эрэмбэлэх, нэрс, газрууд болон эхний гурвыг авах найман үйлдэлтэй. sort хийхийн өмнө массивыг хуулна. toSorted() нь шууд шинэ массив буцаах өөр арга.
- js/objectTools.js дотор spread, destructuring, rest ашиглан объект боловсруулсан. groupByPlace нь Object.groupBy ашиглаж, хуучин хөтөч дээр reduce ажиллуулна. Can I Use-ийн хүснэгтээр Chrome ба Edge 117, Firefox 119, Safari 17.4-өөс бүрэн дэмжинэ.
- Album.add нь өгөгдлийг structuredClone ашиглан хуулж хадгална. photos, find болон toJSON хуулбар буцаадаг тул доторх tags массивыг гаднаас өөрчлөх боломжгүй. FeaturedAlbum ижил likes-тэй зургуудыг id өсөх дарааллаар эрэмбэлнэ.
- Хайлтад зөвхөн зай оруулаад нийт тоог шалга. «Онцлох гурав» харагдац сонгоод like дар. «Газар» шүүлтүүр нь сонгосон харагдацын жагсаалтад үйлчилнэ. Маягтад Lab 9-ийн validateName функцийг нэр болон газрын талбарт ашиглав.

## Тест ба алдаа оношлох

lab10 хавтас дотроос Node.js 18 буюу түүнээс шинэ хувилбараар npm test ажиллуулна. node tests.js --debug-examples командаар гурван алдааны шалтгааныг Console дээр давтан үзнэ.

| Жишээ | Яагаад алдаа гардаг вэ? | Засвар |
|---|---|---|
| totalLikes | Эхний утгагүй reduce нь хоосон массив дээр алдаа өгнө. | 0-ээс эхлүүлнэ. |
| hasTag | Эхний шошгоны индекс 0 тул Boolean(0) нь false болно. | Индексийг -1-тэй харьцуулна. |
| sortedCopy | sort эх массивын дарааллыг өөрчилдөг. | Spread хуулбарыг эрэмбэлнэ. |

PDF-д багшийн эх төсөл, тест, найман массив ба найман объектын функцийн нэрс хавсаргагдаагүй. Тиймээс цомогт тохирох үйлдлүүд сонгож, makeCard, renderCards, гурван алдааны жишээ болон тестүүдийг энэ хувилбарт шинээр бичсэн. Багшийн эх тесттэй нийцэх эсэхийг тэр файлуудаар шалгана.

[Can I Use — Object.groupBy](https://caniuse.com/mdn-javascript_builtins_object_groupby) · [MDN — structuredClone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone) · [MDN — toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted) · [MDN — Object.groupBy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy)
