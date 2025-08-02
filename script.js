// QRCodeStyling instance
const qrCode = new QRCodeStyling({
  width: 200,
  height: 200,
  data: "",
  image: "",
  dotsOptions: {
    color: "#000000",
    type: "rounded",
  },
  backgroundOptions: {
    color: "#ffffff",
  },
});

// DOM elements
const qrText = document.getElementById("qrText");
const colorDark = document.getElementById("colorDark");
const colorLight = document.getElementById("colorLight");
const qrContainer = document.getElementById("qrcode");
const downloadPngBtn = document.getElementById("downloadPngBtn");
const downloadSvgBtn = document.getElementById("downloadSvgBtn");

// Append initial QR code
qrCode.append(qrContainer);

// Function to update QR
function updateQR() {
  qrCode.update({
    data: qrText.value,
    dotsOptions: {
      color: colorDark.value,
    },
    backgroundOptions: {
      color: colorLight.value,
    },
  });
}

// Live updates
qrText.addEventListener("input", updateQR);
colorDark.addEventListener("change", updateQR);
colorLight.addEventListener("change", updateQR);

// Download PNG
downloadPngBtn.addEventListener("click", () => {
  qrCode.download({ extension: "png" });
});

// Download SVG
downloadSvgBtn.addEventListener("click", () => {
  qrCode.download({ extension: "svg" });
});
