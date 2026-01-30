document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const businessList = document.getElementById('businessList');

  // ملء خيارات التصنيف من البيانات
  const categories = [...new Set(data.map(item => item.category))];
  categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });

  // دالة تحديث القائمة بحسب التصفية
  function updateList() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    businessList.innerHTML = '';
    data.forEach(item => {
      if (selectedCategory && item.category !== selectedCategory) return;
      if (searchTerm) {
        const combinedText = (item.name + ' ' + item.category).toLowerCase();
        if (!combinedText.includes(searchTerm)) return;
      }
      // إنشاء عنصر القائمة
      const li = document.createElement('li');
      li.className = 'business-item';
      const nameElem = document.createElement('h2');
      nameElem.textContent = item.name;
      li.appendChild(nameElem);
      const categoryElem = document.createElement('p');
      categoryElem.textContent = item.category;
      li.appendChild(categoryElem);
      const addressElem = document.createElement('p');
      addressElem.textContent = item.address;
      li.appendChild(addressElem);
      // زر الاتصال والواتساب إن وجد رقم
      if (item.phone) {
        const telNumber = item.phone.startsWith('0') ? '+20' + item.phone.slice(1) : item.phone;
        const callLink = document.createElement('a');
        callLink.href = 'tel:' + telNumber;
        callLink.className = 'btn btn-call';
        callLink.textContent = 'الاتصال';
        li.appendChild(callLink);
        const waNumber = item.phone.startsWith('0') ? '20' + item.phone.slice(1) : item.phone;
        const waLink = document.createElement('a');
        waLink.href = 'https://wa.me/' + waNumber;
        waLink.className = 'btn btn-whatsapp';
        waLink.target = '_blank';
        waLink.textContent = 'واتساب';
        li.appendChild(waLink);
      }
      // زر الاتجاهات (Google Maps)
      const mapsQuery = encodeURIComponent(item.name + ' ' + item.address);
      const mapsLink = document.createElement('a');
      mapsLink.href = 'https://www.google.com/maps/search/?api=1&query=' + mapsQuery;
      mapsLink.className = 'btn btn-directions';
      mapsLink.target = '_blank';
      mapsLink.textContent = 'الاتجاهات';
      li.appendChild(mapsLink);

      businessList.appendChild(li);
    });
  }

  // تفعيل التحديث عند البحث أو تغيير التصنيف
  searchInput.addEventListener('input', updateList);
  categoryFilter.addEventListener('change', updateList);

  // عرض القائمة مبدئيًا
  updateList();
});