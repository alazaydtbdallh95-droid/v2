// دالة لفتح وإغلاق القائمة
function toggleAccessibilityMenu() {
    const menu = document.getElementById('accessibility-menu');
    menu.style.display = (menu.style.display === 'none' || menu.style.display === '') ? 'block' : 'none';
}

// دالة تكبير الخط
function toggleLargerText() {
    const isLarger = document.body.classList.toggle('larger-text');
    localStorage.setItem('largerText', isLarger);
}

// دالة التباين العالي
function toggleHighContrast() {
    const isHighContrast = document.body.classList.toggle('high-contrast');
    localStorage.setItem('highContrast', isHighContrast);
}

// دالة تمييز الروابط
function toggleHighlightLinks() {
    const isHighlighted = document.body.classList.toggle('highlight-links');
    localStorage.setItem('highlightLinks', isHighlighted);
}



    // استرجاع الحالات من المتصفح (localStorage)
    if (localStorage.getItem('largerText') === 'true') {
        document.body.classList.add('larger-text');
        if(document.getElementById('check-larger-text')) document.getElementById('check-larger-text').checked = true;
    }
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
        if(document.getElementById('check-high-contrast')) document.getElementById('check-high-contrast').checked = true;
    }
    if (localStorage.getItem('highlightLinks') === 'true') {
        document.body.classList.add('highlight-links');
        if(document.getElementById('check-highlight-links')) document.getElementById('check-highlight-links').checked = true;
    }
