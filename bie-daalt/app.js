const form = document.querySelector('#form');
const error = document.querySelector('#error');
const receipt = document.querySelector('#receipt');
const api = window.ORDER_API;
const demo = !api;
const submit = form.querySelector('[type=submit]');
submit.disabled = false;
document.querySelector('#mode').textContent = demo
  ? 'Хичээлийн туршилтын горим. Жишээ мэдээлэл ашиглаарай. Хүсэлт зөвхөн энэ табд бүртгэгдэнэ.'
  : 'Таны нэр, утас, хаягийг суурилуулалтын хүсэлтийг бүртгэхэд ашиглана.';
for (const button of document.querySelectorAll('[data-filter]')) {
  button.addEventListener('click', () => {
    for (const other of document.querySelectorAll('[data-filter]')) other.setAttribute('aria-pressed', String(other === button));
    const cards = [...document.querySelectorAll('[data-types]')];
    for (const card of cards) card.hidden = button.dataset.filter !== 'all' && !card.dataset.types.split(' ').includes(button.dataset.filter);
    document.querySelector('#matches').textContent = cards.filter(card => !card.hidden).length + ' төхөөрөмж';
  });
}
for (const button of document.querySelectorAll('[data-pick]')) {
  button.addEventListener('click', () => {
    receipt.hidden = true;
    form.hidden = false;
    form.elements.model.value = button.dataset.pick;
    location.hash = 'order';
    form.elements.customer.focus({preventScroll:true});
  });
}
const about = document.querySelector('#about');
document.querySelector('#about-open').addEventListener('click', () => about.showModal());
about.addEventListener('click', event => {
  if (event.target !== about) return;
  const rect = about.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) about.close();
});

const regions = JSON.parse(document.getElementById('regions-data').textContent);
const {region, sub, unit} = form.elements;
region.add(new Option('Улаанбаатар хот', 'Улаанбаатар'));
for (const name of Object.keys(regions).filter(name => name !== 'Улаанбаатар').sort((a,b) => a.localeCompare(b,'mn'))) {
  region.add(new Option(name, name));
}
function updateRegion() {
  const options = regions[region.value] || [];
  const city = region.value === 'Улаанбаатар';
  sub.replaceChildren(new Option(options.length ? 'Сонгоно уу' : 'Эхлээд хот / аймгаа сонгоно уу', ''));
  for (const name of options) sub.add(new Option(name,name));
  sub.disabled = !options.length;
  unit.disabled = !options.length;
  unit.value = '';
  document.querySelector('#sub-label').textContent = !options.length ? 'Дүүрэг / сум' : city ? 'Дүүрэг' : 'Сум';
  document.querySelector('#unit-label').textContent = !options.length ? 'Хороо / баг' : city ? 'Хороо' : 'Баг';
  unit.placeholder = city ? 'Жишээ нь 3-р хороо' : 'Багийн нэр эсвэл дугаар';
}
region.addEventListener('change',updateRegion);
sub.addEventListener('change', () => { unit.value = ''; });
updateRegion();

class Order {
  constructor(fields) {
    this.model = fields.get('model');
    this.visit = fields.get('visit') || '';
    this.note = fields.get('note').trim();
    this.customer = fields.get('customer').trim();
    this.phone = fields.get('phone').replace(/[\s-]/g,'').replace(/^\+976/,'');
    const capital = fields.get('region') === 'Улаанбаатар';
    this.address = [
      fields.get('region') + (capital ? ' хот' : ' аймаг'),
      fields.get('sub') + (capital ? ' дүүрэг' : ' сум'),
      fields.get('unit').trim(), fields.get('address').trim()
    ].join(', ');
  }
}
let key = crypto.randomUUID();
form.addEventListener('input', () => {key = crypto.randomUUID(); error.textContent = '';});
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const order = new Order(new FormData(form));
  for (const [field, valid, message] of [
    ['customer',order.customer.length >= 2,'Нэрээ 2-оос доошгүй тэмдэгтээр оруулна уу.'],
    ['phone',/^\d{8}$/.test(order.phone),'Утасны 8 оронтой дугаараа оруулна уу.'],
    ['unit',unit.value.trim().length > 0,'Хороо эсвэл багийн нэр, дугаарыг оруулна уу.'],
    ['address',form.elements.address.value.trim().length >= 3,'Гудамж, байр эсвэл тоотыг оруулна уу.']
  ]) {
    if (!valid) {error.textContent = message; form.elements[field].focus(); return;}
  }
  submit.disabled = true;
  error.textContent = '';
  try {
    let id;
    if (demo) {
      id = 'DEMO-' + key.slice(0,8);
      sessionStorage.setItem(id, JSON.stringify({model:order.model, date:new Date().toISOString()}));
    } else {
      const response = await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...order,key})});
      if (!response.ok) throw new Error();
      id = (await response.json()).id;
      if (!id) throw new Error();
    }
    receipt.querySelector('p').textContent = (demo ? 'Туршилтын бүртгэлийн дугаар ' : 'Суурилуулалтын хүсэлтийн дугаар ') + id;
    form.hidden = true;
    receipt.hidden = false;
    receipt.focus();
    form.reset();
    updateRegion();
    key = crypto.randomUUID();
  } catch {error.textContent = 'Бүртгэж чадсангүй. Холболтоо шалгаад дахин оролдоно уу.';}
  finally {submit.disabled = false;}
});
document.querySelector('#again').addEventListener('click', () => {
  receipt.hidden = true; form.hidden = false; form.elements.customer.focus();
});

const today = new Date();
form.elements.visit.min = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
const estimate = document.querySelector('#estimate');
const pricing = {
  ro: { usd:360, capacity:1382, cartridge:89.99, extras:62.99 + 41.99 },
  cl: { usd:154.99, capacity:2270, cartridge:83.99, extras:0 }
};
const money = value => Math.round(value).toLocaleString('en-US') + ' ₮';
function updateEstimate() {
  const fields = estimate.elements;
  document.querySelector('#persons').value = fields.people.value + ' хүн';
  const set = (id, text) => {document.getElementById(id).textContent = text;};
  if (!estimate.checkValidity()) {
    for (const id of ['annual','payback','bottled','filters-cost','volume','cycles']) set(id,'');
    set('sign-label','Литр болон савны үнийг зөв оруулна уу.');
    return;
  }
  const model = pricing[fields.model.value];
  const liters = Number(fields.people.value) * (Number(fields.liters.value) + (fields.cook.checked ? 1.5 : 0)) * 365;
  const bottles = liters / 19;
  const bottled = bottles * Number(fields.bottle.value);
  const sets = Math.max(2, liters / model.capacity);
  const maintenance = (sets * model.cartridge + model.extras) * 3616;
  const net = bottled - maintenance;
  set('sign-label',net >= 0 ? 'Жилд хэмнэх дүн' : 'Жилд илүү гарах зардал');
  set('annual',money(Math.abs(net)));
  const overloaded = fields.model.value === 'ro' && liters / 365 > 50.4;
  set('payback',overloaded ? 'Хэрэглээ энэ загварын 50.4 л/хоног хүчин чадлаас давсан. Энэ дүн онолын тооцоо.' : net > 0 ? 'Төхөөрөмжийн үнэ ойролцоогоор ' + Math.ceil(model.usd * 3616 / net * 12) + ' сард нөхөгдөнө.' : 'Энэ хэрэглээнд төхөөрөмжийн үнэ хэмнэлтээр нөхөгдөхгүй.');
  set('bottled',money(bottled)); set('filters-cost',money(maintenance));
  set('volume',Math.round(liters).toLocaleString('en-US') + ' л/жил · ойролцоогоор ' + Math.round(bottles) + ' сав');
  set('cycles','Жилийн дундаж ' + sets.toFixed(1) + ' иж бүрдэл' + (fields.model.value === 'ro' ? ' + мембран, эрдэсжүүлэгч.' : '.'));
}
estimate.addEventListener('submit',event => event.preventDefault());
estimate.addEventListener('input',updateEstimate);
updateEstimate();
