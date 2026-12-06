const titleInput = document.getElementById('propTitle');
const typeInput = document.getElementById('propType');
const cityInput = document.getElementById('propCity');
const bedsInput = document.getElementById('bedrooms');
const bathsInput = document.getElementById('bathrooms');
const priceInput = document.getElementById('rentPrice');
const imageInput = document.getElementById('propImage');
const propertyForm = document.getElementById('propertyForm');

let uploadedImageData = "";

function updateTitle() {
    document.getElementById('prevTitle').textContent = titleInput.value || 'Your Property Title';
}

function updateType() {
    document.getElementById('prevType').textContent = typeInput.value;
}

function updateCity() {
    document.getElementById('prevCity').textContent = cityInput.value || 'City / Area';
}

function updateBeds() {
    document.getElementById('prevBeds').textContent = bedsInput.value || '1';
}

function updateBaths() {
    document.getElementById('prevBaths').textContent = bathsInput.value || '1';
}

function updatePrice() {
    const formattedPrice = Number(priceInput.value).toLocaleString();
    document.getElementById('prevPrice').textContent = priceInput.value ? formattedPrice : '0';
}

titleInput.addEventListener('input', updateTitle);
typeInput.addEventListener('change', updateType);
cityInput.addEventListener('input', updateCity);
bedsInput.addEventListener('input', updateBeds);
bathsInput.addEventListener('input', updateBaths);
priceInput.addEventListener('input', updatePrice);

imageInput.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            const canvas = document.createElement('canvas');
            const maxWidth = 800;
            const scale = Math.min(1, maxWidth / img.width);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;

            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            uploadedImageData = canvas.toDataURL('image/jpeg', 0.7);
            document.getElementById('previewImgBox').innerHTML = `<img src="${uploadedImageData}" alt="Property Preview">`;
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

propertyForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const selectedAmenities = [];
    document.querySelectorAll('input[name="amenities"]:checked').forEach((checkbox) => {
        selectedAmenities.push(checkbox.value);
    });

    const newProperty = {
        id: Date.now(),
        title: titleInput.value,
        type: typeInput.value,
        city: cityInput.value,
        address: document.getElementById('propAddress').value,
        bedrooms: bedsInput.value,
        bathrooms: bathsInput.value,
        price: priceInput.value,
        amenities: selectedAmenities,
        description: document.getElementById('propDesc').value,
        image: uploadedImageData,
        owner: document.getElementById('ownerName').value,
        phone: document.getElementById('ownerPhone').value,
        status: 'Pending'
    };

    try {
        let properties = JSON.parse(localStorage.getItem('rentme_properties')) || [];
        properties.push(newProperty);
        localStorage.setItem('rentme_properties', JSON.stringify(properties));

        alert('Success! Your property "' + newProperty.title + '" has been submitted for Admin approval.');

        this.reset();
        uploadedImageData = "";
        document.getElementById('prevTitle').textContent = 'Your Property Title';
        document.getElementById('prevType').textContent = 'Apartment';
        document.getElementById('prevCity').textContent = 'City / Area';
        document.getElementById('prevBeds').textContent = '1';
        document.getElementById('prevBaths').textContent = '1';
        document.getElementById('prevPrice').textContent = '0';
        document.getElementById('previewImgBox').innerHTML = 'No Image Selected';
    } catch (error) {
        console.error(error);
        alert('Error saving property: Storage is full. Try clearing browser site data or uploading a smaller image.');
    }
});