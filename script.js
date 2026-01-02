const APPSHEET_ACCESS_KEY = "V2-CIB6A-wMhhm-37zNL-I2C1m-GOVFv-l6sbT-Fi0le-ifo23";
const APP_ID = "a789e3e3-e9e9-4a07-a04a-a4133ff425ab";
const TABLE_NAME = "data";
const API_URL = `https://www.appsheet.com/api/v2/apps/${APP_ID}/tables/${TABLE_NAME}/Action`;

document.getElementById('surveyForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = document.getElementById('submitBtn');
    const loader = document.getElementById('loader');
    const btnText = document.querySelector('.btn-text');
    const notification = document.getElementById('notification');

    // Show loader
    btn.disabled = true;
    loader.style.display = 'block';
    btnText.style.display = 'none';
    notification.style.opacity = '0';

    // Get form data
    const formData = new FormData(this);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });

    // Format datetime if needed (replace T with space for better compatibility)
    if (data.thoi_gian_khao_sat) {
        data.thoi_gian_khao_sat = data.thoi_gian_khao_sat.replace('T', ' ');
    }

    // Construct Payload
    const payload = {
        "Action": "Add",
        "Properties": {
            "Locale": "vi-VN",
            "Timezone": "Asia/Ho_Chi_Minh"
        },
        "Rows": [
            data // AppSheet expects an array of rows
        ]
    };

    fetch(API_URL, {
        method: 'POST',
        headers: {
            'applicationAccessKey': APPSHEET_ACCESS_KEY,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok: ' + response.statusText);
        }
        return response.json();
    })
    .then(result => {
        console.log('Success:', result);
        showNotification('Gửi thông tin thành công! Cám ơn bạn.', 'success');
        this.reset();
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Có lỗi xảy ra khi gửi. Vui lòng thử lại.', 'error');
    })
    .finally(() => {
        // Hide loader
        btn.disabled = false;
        loader.style.display = 'none';
        btnText.style.display = 'block';
    });
});

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`; // remove hidden
    notification.style.opacity = '1';

    // Auto hide after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
    }, 5000);
}
