document.addEventListener('DOMContentLoaded', function() {
  // Калькулятор доставки
  const calcBtn = document.getElementById('calcMainBtn');
  const calcResult = document.getElementById('calcMainResult');
  
  if (calcBtn) {
    calcBtn.addEventListener('click', function() {
      const from = document.getElementById('fromCityMain').value;
      const to = document.getElementById('toCityMain').value;
      const weight = parseFloat(document.getElementById('weightMain').value) || 0;
      const size = document.getElementById('sizeMain').value;
      
      let base = 0;
      if (from === 'Санкт-Петербург' && to === 'Москва') base = 4500;
      else if (from === 'Москва' && to === 'Санкт-Петербург') base = 4500;
      else if (from === 'Москва' && to === 'Новосибирск') base = 22000;
      else if (from === 'Новосибирск' && to === 'Москва') base = 25000;
      else if (from === 'Санкт-Петербург' && to === 'Новосибирск') base = 24000;
      else base = 8000;
      
      let sizeCoef = 1;
      if (size === 'коробS') sizeCoef = 1.1;
      else if (size === 'коробXS') sizeCoef = 0.95;
      
      let total = (base + weight * 12) * sizeCoef;
      total = Math.round(total / 50) * 50;
      calcResult.innerHTML = `Ориентировочная стоимость: ${total.toLocaleString()} руб.`;
    });
  }
  
  // Трекинг посылки
  const trackBtn = document.getElementById('trackMainBtn');
  const trackResult = document.getElementById('trackMainResult');
  
  if (trackBtn) {
    trackBtn.addEventListener('click', function() {
      const input = document.getElementById('trackInputMain').value.trim();
      
      if (!input) {
        trackResult.innerHTML = 'Введите номер накладной';
        return;
      }
      
      const statuses = [
        { 
          text: 'В пути', 
          class: 'in-transit', 
          location: 'Сортировочный центр, г. Тверь', 
          date: '03.07.2026',
          status: 'Принят → Транзит → Прибыл в регион'
        },
        { 
          text: 'Доставлен', 
          class: 'delivered', 
          location: 'г. Санкт-Петербург, ул. Логистов 5', 
          date: '02.07.2026',
          status: 'Принят → Транзит → Доставлен получателю'
        },
        { 
          text: 'В пути', 
          class: 'in-transit', 
          location: 'Транзитный склад, г. Ярославль', 
          date: '04.07.2026',
          status: 'Принят → Транзит → Прибыл в регион'
        },
      ];
      
      const random = Math.floor(Math.random() * statuses.length);
      const st = statuses[random];
      
      trackResult.innerHTML = `
        <div><span class="track-status ${st.class}">${st.text}</span>  •  Москва → Санкт-Петербург</div>
        <div style="margin-top: 8px;">Текущее место: ${st.location}</div>
        <div>Ожидаемая доставка: ${st.date}</div>
        <div style="margin-top: 8px; background: #dce6f2; padding: 8px 14px; border-radius: 40px;">Статус: ${st.status}</div>
      `;
    });
  }
  
  // Навигационные ссылки
  document.getElementById('gotoFullCalc')?.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Переход на страницу полного калькулятора');
  });
  
  document.getElementById('gotoCalcFromTariff')?.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Переход на страницу полного калькулятора для точного расчёта');
  });
  
  document.getElementById('navCalc')?.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Страница калькулятора');
  });
  
  document.getElementById('navTracking')?.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Страница трекинга');
  });
});