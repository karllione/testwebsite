const SHEET_ID = '1WKj6v2lg_6IavSYw0oh01J3cAn9rCNntDtTxPtvkZdA';

function loadPrices() {
    console.log("Загрузка данных через JSONP...");
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=responseHandler:handleData`;

    const script = document.createElement('script');
    script.src = url;
    document.body.appendChild(script);
}

window.handleData = function(response) {
    const container = document.querySelector(".accordion");
    if (!container) return;

    try {
        const rows = response.table.rows;
        const data = rows.map(row => ({
            category: row.c[0] ? String(row.c[0].v) : '',
            icon: row.c[1] ? String(row.c[1].v) : '',
            name: row.c[2] ? String(row.c[2].v) : '',
            price: row.c[3] ? String(row.c[3].v) : ''
        }));

        const categories = {};
        
        data.forEach((item, index) => {
            if (index === 0 || !item.name || item.name === 'name') return;
            
            const cat = item.category.trim() || "Общие услуги";
            if (!categories[cat]) {
                categories[cat] = { 
                    icon: item.icon.trim() || "", 
                    services: [] 
                };
            }
            categories[cat].services.push(item);
        });

        renderAccordion(categories);
    } catch (e) {
        console.error("Ошибка обработки:", e);
        container.innerHTML = `<div style="text-align:center; padding:20px; color:red;">Ошибка обработки данных</div>`;
    }
};

function renderAccordion(categories) {
    const container = document.querySelector(".accordion");
    container.innerHTML = ""; 

    Object.keys(categories).forEach(catName => {
        const catData = categories[catName];
        const itemHtml = `
            <div class="accordion__item">
                <button class="accordion__header" aria-expanded="false">
                    <div class="header-left">
                        <i class="${catData.icon} category-icon"></i> 
                        <span class="category-name">${catName}</span>
                    </div>
                    <div class="icon-box"><i class="ri-arrow-down-s-line"></i></div>
                </button>
                <div class="accordion__content">
                    <div class="accordion__body">
                        <div class="services-list">
                            ${catData.services.map(s => `
                                <div class="price-row">
                                    <span class="service-name">${s.name}</span>
                                    <span class="price-divider"></span>
                                    <span class="service-price">${s.price}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', itemHtml);
    });

    initAccordionLogic();
}

function initAccordionLogic() {
    const headers = document.querySelectorAll(".accordion__header");
    headers.forEach(header => {
        header.onclick = function() {
            const item = this.parentElement;
            const content = this.nextElementSibling;
            const isActive = item.classList.contains("active");

            // Закрыть другие
            document.querySelectorAll(".accordion__item").forEach(el => {
                el.classList.remove("active");
                el.querySelector(".accordion__content").style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        };
    });
}

// Инициализация
document.addEventListener("DOMContentLoaded", loadPrices);