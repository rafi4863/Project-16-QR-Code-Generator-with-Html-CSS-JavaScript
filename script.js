
const generateQRcode = () => {
    const inputBox = document.getElementById('input-box');
    const inputTextValue = inputBox.value;
    const QRImage = document.getElementById('QR-image');
    const resultBoxParent =document.getElementById('result-box-parent');

    if (inputTextValue.trim()) {
        QRImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputTextValue}`;
        QRImage.style.display = 'block';
        resultBoxParent.style.backgroundColor = 'black';

        inputBox.value = "";
    }
    else{
        alert('Please enter text or URL to generate QR code');
    }
}