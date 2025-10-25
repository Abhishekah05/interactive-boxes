let selectedProduct = 2;

function selectProduct(productNum) {
    // Deselect all products
    for (let i = 1; i <= 3; i++) {
        const box = document.getElementById('product' + i);
        const radio = document.getElementById('radio' + i);
        const options = document.getElementById('options' + i);
        
        box.classList.remove('selected', 'expanded');
        radio.classList.remove('checked');
        
        if (options) {
            options.classList.remove('show');
        }
    }

    // Select clicked product
    const selectedBox = document.getElementById('product' + productNum);
    const selectedRadio = document.getElementById('radio' + productNum);
    const selectedOptions = document.getElementById('options' + productNum);
    
    selectedBox.classList.add('selected');
    selectedRadio.classList.add('checked');
    
    if (selectedOptions) {
        selectedBox.classList.add('expanded');
        selectedOptions.classList.add('show');
    }

    selectedProduct = productNum;

    // Update total price
    updateTotal(productNum);
}

function updateTotal(productNum) {
    const prices = {
        1: '$10.00 USD',
        2: '$18.00 USD',
        3: '$24.00 USD'
    };

    const totalElement = document.querySelector('.total');
    totalElement.textContent = 'Total : ' + prices[productNum];
}

// Initialize with product 2 selected
window.onload = function() {
    selectProduct(2);
};